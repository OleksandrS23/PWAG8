import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

import { CreateVehicleTypeDto } from './dto/create-vehicleType.dto';
import { UpdateVehicleTypeDto } from './dto/update-vehicleType.dto';
import { VehicleType } from './schema/vehicleType.schema';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class VehicleTypeService {
  constructor(
    @InjectModel(VehicleType.name)
    private vehicleTypeModel: Model<VehicleType>,
    private readonly userService: UsersService,
  ) {}

  async create(
    createVehicleTypeDto: CreateVehicleTypeDto,
    user: any,
  ): Promise<VehicleType> {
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

    const createdVehicleType = new this.vehicleTypeModel(createVehicleTypeDto);
    return createdVehicleType.save();
  }

  async findAll() {
    return this.vehicleTypeModel.find({});
  }

  async findOne(id: string): Promise<VehicleType> {
    return this.vehicleTypeModel.findById(id);
  }

  async update(
    id: string,
    updateVehicleTypeDto: UpdateVehicleTypeDto,
    user: any,
  ): Promise<VehicleType> {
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
    return this.vehicleTypeModel.findByIdAndUpdate(id, updateVehicleTypeDto);
  }

  async remove(id: string, user: any): Promise<VehicleType> {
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

    return this.vehicleTypeModel.findByIdAndDelete(id);
  }
}
