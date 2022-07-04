import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import mongoose, { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

import { CreateRoteDto } from './dto/create-rote.dto';
import { UpdateRoteDto } from './dto/update-rote.dto';

import { Rote, Rote as RoteSch } from './schema/rote.schema';
import { UsersService } from './../users/users.service';
import { ParseObjectIdPipe } from '../utils/parse-object-id.pipe';
import { VehiclesService } from '../vehicles/vehicles.service';
import { FilterRoteDto } from './dto/filters-rote.dto';
import { PositionsService } from '../positions/positions.service';
import { CreatePositionDto } from '../positions/dto/create-position.dto';
import { getDistance } from 'geolib';
import { UpdateVehiclesDto } from '../vehicles/dto/update-vehicles.dto';
import { sendNotification } from '../utils/pushNotifications';

@Injectable()
export class RotesService {
  constructor(
    @InjectModel(RoteSch.name)
    private roteModel: Model<RoteSch>,
    private readonly vehicleService: VehiclesService,
    private readonly userService: UsersService,
    @Inject(forwardRef(() => PositionsService))
    private readonly positionService: PositionsService,
  ) {}

  async create(createRotesDto: CreateRoteDto, user: any): Promise<Rote> {
    const parseObject = new ParseObjectIdPipe();
    let errorList = new Array<String>();

    //Business Rules
    //Validate fields
    if (createRotesDto.cost && createRotesDto.cost < 0) {
      errorList.push('Cost must be higher than zero.');
    }

    if (createRotesDto.distance && createRotesDto.distance < 0) {
      errorList.push('Distance must be higher than zero.');
    }

    if (createRotesDto.duration && createRotesDto.duration < 0) {
      errorList.push('Duration must be higher than zero.');
    }

    //1º - Validate if the vehicle exists
    const vehicle = await this.vehicleService.findOne(
      parseObject.transform(createRotesDto.vehicle),
    );

    if (!vehicle) {
      errorList.push("Vehicle doesn't exists, enter a valid vehicle.");
    } else {
      if (vehicle.estado != 'Disponível') {
        errorList.push('This vehicle is not available.');
      }
    }

    //2º - Validate if the user exists
    const u = await this.userService.findByHash(user.id);

    if (!u) {
      errorList.push("User doesn't exists, enter a valid user.");
    }

    if (errorList.length > 0) {
      throw new BadRequestException({
        message: errorList,
      });
    }

    const initDate = new Date();
    const rote = {
      year: +initDate.getFullYear(),
      month: +initDate.getMonth() + 1,
      day: +initDate.getDate(),
      initialDateRote: initDate,
      finalDateRote: null,
      cost: vehicle.tipo.valor,
      distance: 0,
      duration: 0,
      finish_flag: createRotesDto.finish_flag,
      user: u,
      vehicle: vehicle,
    };

    const updateVehicle: UpdateVehiclesDto = new UpdateVehiclesDto();
    updateVehicle.estado = 'Ocupado';
    const updated = await this.vehicleService.update(
      vehicle.id,
      updateVehicle,
      user,
    );
    const createRote = new this.roteModel(rote);
    if (updated) {
      return await createRote.save();
    } else {
      throw new BadRequestException('Something got wrong. We are sorry ;(');
    }
  }

  async findWeek(page: number) {
    const today = new Date();
    const firstWeek = new Date(today.setDate(today.getDate() - 7 * page));
    const lastWeek = new Date(today.setDate(today.getDate() + 7));
    const filter = {
      initialDateRote: {
        $gte: firstWeek,
        $lte: lastWeek,
      },
    };
    const result = await this.roteModel.aggregate([
      {
        $match: filter,
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$initialDateRote' },
          },
          totalTrips: {
            $count: {},
          },
        },
      },
    ]);

    return result;
  }

  async findVehicleType(page: number) {
    const today = new Date();
    const firstWeek = new Date(today.setDate(today.getDate() - 7 * page));
    const lastWeek = new Date(today.setDate(today.getDate() + 7));
    const filter = {
      initialDateRote: {
        $gte: firstWeek,
        $lte: lastWeek,
      },
    };
    const result = await this.roteModel.aggregate([
      {
        $match: filter,
      },
      {
        $lookup: {
          from: 'vehicles',
          localField: 'vehicle',
          foreignField: '_id',
          as: 'vehicle',
        },
      },
      {
        $lookup: {
          from: 'vehicletypes',
          localField: 'vehicle.tipo',
          foreignField: '_id',
          as: 'vehicletype',
        },
      },
      {
        $unwind: '$vehicletype',
      },
      {
        $group: {
          _id: {
            day: {
              $dateToString: { format: '%Y-%m-%d', date: '$initialDateRote' },
            },
            vehicleType: '$vehicletype',
          },
          totalTrips: {
            $count: {},
          },
        },
      },
    ]);

    return result;
  }

  //Return all the Rotes in the DB
  //Later will add filters to the service
  async findAll(
    page: number,
    perPage: number,
    filterRote: FilterRoteDto,
    user: any,
  ) {
    var filter = {};

    const u = await this.userService.findByHash(user.id);

    if (!u) {
      throw new NotFoundException("User doesn't exists, enter a valid user.");
    }

    if (u.userType.toString() === 'Admin') {
      if (filterRote.user) {
        Object.assign(filter, { user: filterRote.user });
      }
    } else {
      Object.assign(filter, { user: u._id });
    }

    if (filterRote.vehicle) {
      Object.assign(filter, { vehicle: filterRote.vehicle });
    }

    if (filterRote.finish_flag) {
      var isCloseOrAlive = filterRote.finish_flag === 'true';
      Object.assign(filter, { finish_flag: isCloseOrAlive });
    }

    const query = this.roteModel.find(filter);
    const results = await query
      .clone()
      .populate({
        path: 'user',
        select: '_id name userType',
      })
      .populate({
        path: 'vehicle',
        populate: { path: 'tipo' },
      })
      .sort({ initialDateRote: -1 })
      .skip((page - 1) * perPage)
      .limit(perPage);
    return results;
  }

  //Return one Rote
  async findOne(id: string, user: any) {
    var filter = {};

    const u = await this.userService.findByHash(user.id);

    if (!u) {
      throw new NotFoundException("User doesn't exists, enter a valid user.");
    }

    if (u.userType.toString() !== 'Admin') {
      Object.assign(filter, {
        user: new mongoose.Types.ObjectId(user.id),
      });
    }

    Object.assign(filter, { _id: new mongoose.Types.ObjectId(id) });

    //Business Rule
    //1º Check if exist the Rote
    const rote = await this.roteModel.aggregate([
      {
        $match: filter,
      },
      {
        $lookup: {
          from: 'users',
          localField: 'user',
          foreignField: '_id',
          as: 'user',
        },
      },
      {
        $unwind: '$user',
      },
      {
        $lookup: {
          from: 'vehicles',
          localField: 'vehicle',
          foreignField: '_id',
          as: 'vehicle',
        },
      },
      {
        $unwind: '$vehicle',
      },
      {
        $lookup: {
          from: 'vehicletypes',
          localField: 'vehicle.tipo',
          foreignField: '_id',
          as: 'vehicle.tipo',
        },
      },
      {
        $unwind: '$vehicle.tipo',
      },
      {
        $lookup: {
          from: 'positions',
          localField: '_id',
          foreignField: 'rote',
          as: 'positions',
        },
      },
      {
        $project: {
          _id: 1,
          year: 1,
          month: 1,
          day: 1,
          cost: 1,
          duration: 1,
          distance: 1,
          finish_flag: 1,
          finalDateRote: 1,
          initialDateRote: 1,
          user: {
            _id: 1,
            email: 1,
            name: 1,
          },
          vehicle: {
            _id: 1,
            nQuadro: 1,
            tipo: 1,
            estado: 1,
            lastPosition: 1,
            reservada: 1,
            tempoReservada: 1,
            utilizadorReserva: 1,
          },
          locations: '$positions',
        },
      },
    ]);

    if (rote && rote.length <= 0) {
      throw new NotFoundException({
        message: "The Rote doesn't exists, please enter a valid Rote",
      });
    }

    //Calculate time and distance
    /*
    var currentPoint = null;
    var distance = 0;
    var maxTime = null;
    var minTime = null;
    if (rote[0].positions)
      rote[0].positions.forEach((p) => {
        if (!maxTime || p.createdAt > maxTime) maxTime = p.createdAt;
        if (!minTime || p.createdAt < minTime) minTime = p.createdAt;
        p.location.forEach((l) => {
          if (!currentPoint) currentPoint = l.coordinates;
          else
            distance += getDistance(
              { latitude: currentPoint[1], longitude: currentPoint[0] },
              { latitude: l.coordinates[1], longitude: l.coordinates[0] },
            );
        });
      });

    rote[0].distance = distance;
    //em segundos
    rote[0].duration = Math.round((maxTime - minTime) / 1000);
    rote[0].initialDateRote = minTime;
    rote[0].finalDateRote = maxTime;
    */
    return rote[0];
  }

  //Close Route
  async closeRoute(
    id: string,
    position: CreatePositionDto,
    user: any,
    pushNotificationToken: string,
  ) {
    const roteIsOpen = await this.roteModel.findOne({
      finish_flag: true,
      _id: id,
    });
    if (roteIsOpen) {
      throw new BadRequestException({
        message:
          "The route is already Closed or isn't created yet. Please choose a valid route.",
      });
    }

    position.rote = new mongoose.Types.ObjectId(id);
    const rote = await this.positionService.create(position, user);
    rote.finish_flag = true;
    rote.finalDateRote = new Date();
    rote.duration = Math.round(
      (rote.finalDateRote.getTime() - rote.initialDateRote.getTime()) / 1000,
    );

    const updateVehicle: UpdateVehiclesDto = new UpdateVehiclesDto();
    updateVehicle.estado = 'Disponível';
    const updated = await this.vehicleService.update(
      rote.vehicle._id,
      updateVehicle,
      user,
    );

    if (updated) {
      const createRote = new this.roteModel(rote);
      await createRote.save();
      sendNotification(
        pushNotificationToken,
        'Cykel',
        'O que achou da viagem?',
      );
      return true;
    } else {
      throw new BadRequestException('Something went wrong. We are sorry ;(');
    }
  }

  //Update the Rote
  async update(
    id: string,
    updateRoteDto: UpdateRoteDto,
    user: any,
  ): Promise<Rote> {
    let errorList = new Array<String>();
    //Business Rule

    if (!updateRoteDto.finish_flag) {
      errorList.push('The flag finish only be updated to true.');
    }

    //Valid if the Rote Exists
    var filter = {};

    const u = await this.userService.findByHash(user.id);

    if (!u) {
      throw new NotFoundException("User doesn't exists, enter a valid user.");
    }

    if (u.userType.toString() !== 'Admin') {
      Object.assign(filter, { user: new mongoose.Types.ObjectId(user.id) });
    }

    Object.assign(filter, { _id: id });

    const rote = await this.roteModel.find(filter);

    if (rote === undefined || rote.length == 0) {
      errorList.push("The Rote doesn't exists, please enter a valid Rote.");
    }

    if (errorList.length > 0) {
      throw new BadRequestException({
        message: errorList,
      });
    }

    return this.roteModel
      .findByIdAndUpdate({ _id: id }, updateRoteDto, {
        new: true,
      })
      .populate({ path: 'user', select: '_id name userType' })
      .populate({ path: 'vehicle', populate: { path: 'tipo' } });
  }

  //Update Route for positions
  async updateRouteForPosition(route: Rote): Promise<Rote> {
    return await this.roteModel.findByIdAndUpdate(route._id, route, {
      new: true,
    });
  }

  //Delete the Rote
  async remove(id: string, user: any) {
    //Valid if the Rote Exists
    var filter = {};

    const u = await this.userService.findByHash(user.id);

    if (!u) {
      throw new NotFoundException("User doesn't exists, enter a valid user.");
    }

    if (u.userType.toString() !== 'Admin') {
      Object.assign(filter, { user: new mongoose.Types.ObjectId(user.id) });
    }

    Object.assign(filter, { _id: id });

    const rote = await this.roteModel.find(filter);

    if (rote === undefined || rote.length <= 0) {
      throw new BadRequestException({
        message: "The Rote doesn't exists, please enter a valid Rote.",
      });
    }

    //Delete positions for a determinated Route
    await this.positionService.deletePositionsForARoute(rote[0]._id);

    return this.roteModel
      .findOneAndDelete(filter)
      .populate({ path: 'user', select: '_id name userType' })
      .populate({ path: 'vehicle', populate: { path: 'tipo' } });
  }
}
