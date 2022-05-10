import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

import { CreateVehicleTypeDto } from './dto/create-vehicleType.dto';
import { UpdateVehicleTypeDto } from './dto/update-vehicleType.dto';
import { VehicleType } from './schema/vehicleType.schema';

@Injectable()
export class VehicleTypeService {
  constructor(
    @InjectModel(VehicleType.name)
    private vehicleTypeModel: Model<VehicleType>,
  ) {}

  async create(
    createVehicleTypeDto: CreateVehicleTypeDto,
  ): Promise<VehicleType> {
    const createdVehicleType = new this.vehicleTypeModel(createVehicleTypeDto);
    return createdVehicleType.save();
  }

  async findAll() {
    return this.vehicleTypeModel.find({});
  }

  async findOne(id: number): Promise<VehicleType> {
    return this.vehicleTypeModel.findById(id);
  }

  async update(id: number, updateVehicleTypeDto: UpdateVehicleTypeDto): Promise<VehicleType> {
    return this.vehicleTypeModel.findByIdAndUpdate(id, updateVehicleTypeDto);
  }

  async remove(id: number): Promise<VehicleType> {
    return this.vehicleTypeModel.findByIdAndDelete(id);
  }
}
