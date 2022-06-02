import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

import { CreateVehiclesDto } from './dto/create-vehicles.dto';
import { UpdateVehiclesDto } from './dto/update-vehicles.dto';
import { Vehicle } from './schema/vehicles.schema';

@Injectable()
export class VehiclesService {
  constructor(
    @InjectModel(Vehicle.name)
    private vehicleModel: Model<Vehicle>,
  ) {}

  async create(createVehicleDto: CreateVehiclesDto): Promise<Vehicle> {
    console.log(createVehicleDto);
    const createdVehicle = new this.vehicleModel(createVehicleDto);
    return createdVehicle.save();
  }

  async findAll(
    page: number,
    perPage: number,
    latitude?: number,
    longitude?: number,
    maxDistance?: number,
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
  ): Promise<Vehicle> {
    if (updateVehicleDto.reservada === false) {
      updateVehicleDto.utilizadorReserva = null;
      updateVehicleDto.tempoReservada = null;
    }
    return this.vehicleModel.findByIdAndUpdate(id, updateVehicleDto, {
      new: true,
    });
  }

  async remove(id: string): Promise<Vehicle> {
    return this.vehicleModel.findByIdAndDelete(id);
  }

  //Return all vehicles in a determinate range
  async getVehiclesPerRange(
    latitude: number,
    longitude: number,
    maxDistance: number,
  ) {
    //Validate if the fields are filled
    console.log('Coordinates X:' + latitude);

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

    return this.vehicleModel.find(condition);
  }
}
