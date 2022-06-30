import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

import { CreateVehiclesDto } from './dto/create-vehicles.dto';
import { UpdateVehiclesDto } from './dto/update-vehicles.dto';
import { Vehicle } from './schema/vehicles.schema';
import { UsersService } from 'src/users/users.service';
import { SocketService } from 'src/websocket/socket.service';

@Injectable()
export class VehiclesService {
  constructor(
    @InjectModel(Vehicle.name)
    private vehicleModel: Model<Vehicle>,
    private readonly userService: UsersService,
    private readonly socket: SocketService,
  ) {}

  async create(
    createVehicleDto: CreateVehiclesDto,
    user: any,
  ): Promise<Vehicle> {
    //Get the user which execute the request
    const u = await this.userService.findByHash(user.userId);
    if (!u) {
      throw new NotFoundException(
        "The user which executes the request doesn't exists.",
      );
    }

    //Check if is an admin
    if (u.userType !== 'Admin') {
      throw new BadRequestException('The user is not an admin.');
    }

    this.socket.socket.emit('newVehicle', createVehicleDto.lastPosition);

    const createdVehicle = new this.vehicleModel(createVehicleDto);
    return createdVehicle.save();
  }

  async findAll(
    page: number,
    perPage: number,
    latitude?: number,
    longitude?: number,
    maxDistance?: number,
    nQuadro?: string,
  ) {
    let findParams = {};
    if (!!latitude && !!longitude && !!maxDistance) {
      findParams = {
        'lastPosition.location': {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [longitude, latitude],
            },
            $maxDistance: maxDistance,
          },
        },
      };
    }
    if (nQuadro) findParams['nQuadro'] = { $regex: nQuadro, $options: 'i' };

    const query = this.vehicleModel.find(findParams);

    const results = await query
      .clone()
      .skip((page - 1) * perPage)
      .limit(perPage)
      .populate('tipo utilizadorReserva');

    return results;
  }

  async findOne(id: string): Promise<Vehicle> {
    return this.vehicleModel.findById(id).populate('tipo utilizadorReserva');
  }

  async update(
    id: string,
    updateVehicleDto: UpdateVehiclesDto,
    user: any,
  ): Promise<Vehicle> {
    if (updateVehicleDto.reservada === false) {
      updateVehicleDto.utilizadorReserva = null;
      updateVehicleDto.tempoReservada = null;
    } else {
      //2º - Validate if the user exists
      const u = await this.userService.findByHash(user.userId);

      if (!u) {
        throw new NotFoundException("The user doesn't exists.");
      }

      updateVehicleDto.utilizadorReserva = u._id;
    }

    return this.vehicleModel.findByIdAndUpdate(id, updateVehicleDto, {
      new: true,
    });
  }

  async remove(id: string, user: any): Promise<Vehicle> {
    //Get the user which execute the request
    const u = await this.userService.findByHash(user.userId);
    if (!u) {
      throw new NotFoundException(
        "The user which executes the request doesn't exists.",
      );
    }

    //Check if is an admin
    if (u.userType !== 'Admin') {
      throw new BadRequestException('The user is not an admin.');
    }

    return this.vehicleModel.findByIdAndDelete(id);
  }

  //Return all vehicles in a determinate range
  async getVehiclesPerRange(
    latitude: number,
    longitude: number,
    maxDistance: number,
  ) {
    if (!latitude || !longitude || !maxDistance) {
      throw new NotFoundException({
        message: 'All the fields are mandatory',
      });
    }

    //Get the Vehicles
    let condition = {
      lastPosition: {
        $near: {
          $maxDistance: maxDistance,
          $geometry: {
            type: 'Point',
            coordinates: [latitude, longitude],
          },
        },
      },
    };

    return this.vehicleModel.find(condition).populate('tipo');
  }

  //Return all vehicles in a determinate range
  async findVehicleType() {
    const result = await this.vehicleModel.aggregate([
      {
        $lookup: {
          from: 'vehicletypes',
          localField: 'tipo',
          foreignField: '_id',
          as: 'tipo',
        },
      },
      {
        $unwind: '$tipo',
      },
      {
        $group: {
          _id: '$tipo',
          total: {
            $count: {},
          },
        },
      },
    ]);

    return result;
  }

  //Return all vehicles in a determinate range
  async findVehicleStatus() {
    const result = await this.vehicleModel.aggregate([
      {
        $project: {
          estado: { $ifNull: ['$estado', 'Disponível'] },
        },
      },
      {
        $group: {
          _id: '$estado',
          total: {
            $count: {},
          },
        },
      },
    ]);

    return result;
  }
}
