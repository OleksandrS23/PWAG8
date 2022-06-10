import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

import { CreateRoteDto } from './dto/create-rote.dto';
import { UpdateRoteDto } from './dto/update-rote.dto';

import { Rote, Rote as RoteSch } from './schema/rote.schema';
import { UsersService } from './../users/users.service';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';
import { VehiclesService } from 'src/vehicles/vehicles.service';
import { FilterRoteDto } from './dto/filters-rote.dto';
import { PositionsService } from 'src/positions/positions.service';
import { CreatePositionDto } from 'src/positions/dto/create-position.dto';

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
    }

    //2º - Validate if the user exists
    const u = await this.userService.findOne(parseObject.transform(user.id));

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
      distance: createRotesDto.distance,
      duration: createRotesDto.duration,
      finish_flag: createRotesDto.finish_flag,
      user: u,
      vehicle: vehicle,
    };

    const createRote = new this.roteModel(rote);
    return await await createRote.save();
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

    if (user.admin) {
      if (filterRote.user) {
        Object.assign(filter, { user: filterRote.user });
      }
    } else {
      Object.assign(filter, { user: user.id });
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
      .skip((page - 1) * perPage)
      .limit(perPage);
    return results;
  }

  //Return one Rote
  async findOne(id: string, user: any) {
    var filter = {};

    if (!user.admin) {
      Object.assign(filter, { user: user.id });
    }

    Object.assign(filter, { _id: id });

    //Business Rule
    //1º Check if exist the Rote
    const rote = await this.roteModel
      .findOne(filter)
      .populate({ path: 'user', select: '_id name userType' })
      .populate({ path: 'vehicle', populate: { path: 'tipo' } });

    if (!rote) {
      throw new NotFoundException({
        message: "The Rote doesn't exists, please enter a valid Rote",
      });
    }

    return rote;
  }

  //Close Route
  async closeRoute(id: string, user: any, position: CreatePositionDto) {
    const roteIsOpen = await this.roteModel.find({
      finish_flag: false,
      _id: id,
    });
    if (roteIsOpen) {
      throw new BadRequestException({
        message:
          "The route is already Closed or isn't created yet. Please choose a valid route.",
      });
    }

    const rote = await this.positionService.create(position, user);
    rote.finish_flag = true;
    rote.finalDateRote = new Date();
    rote.duration =
      (rote.finalDateRote.getTime() - rote.initialDateRote.getTime()) / 1000;

    const createRote = new this.roteModel(rote);
    await createRote.save();

    return true;
  }

  //Update the Rote
  async update(
    id: string,
    updateRoteDto: UpdateRoteDto,
    user: any,
  ): Promise<Rote> {
    let errorList = new Array<String>();
    //Business Rule

    if (updateRoteDto.finish_flag) {
      errorList.push('The flag finish only be updated to false.');
    }

    //Valid if the Rote Exists
    var filter = {};

    if (!user.admin) {
      Object.assign(filter, { user: user.id });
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

  //Delete the Rote
  async remove(id: string, user: any) {
    //Valid if the Rote Exists
    var filter = {};

    if (!user.admin) {
      Object.assign(filter, { user: user.id });
    }

    Object.assign(filter, { _id: id });

    const rote = await this.roteModel.find(filter);

    if (rote === undefined || rote.length == 0) {
      throw new BadRequestException({
        message: "The Rote doesn't exists, please enter a valid Rote.",
      });
    }

    return this.roteModel
      .findOneAndDelete(filter)
      .populate({ path: 'user', select: '_id name userType' })
      .populate({ path: 'vehicle', populate: { path: 'tipo' } });
  }
}
