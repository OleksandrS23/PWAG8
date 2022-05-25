import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

import { CreateRoteDto } from './dto/create-rote.dto';
import { UpdateRoteDto } from './dto/update-rote.dto';

import { Rote, Rote as RoteSch } from './schema/rote.schema';
import { UsersService } from './../users/users.service';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';
import { VehiclesService } from 'src/vehicles/vehicles.service';
import { FilterRoteDto } from './dto/filters-rote.dto';

@Injectable()
export class RotesService {
  constructor(
    @InjectModel(RoteSch.name)
    private roteModel: Model<RoteSch>,
    private readonly userService: UsersService,
    private readonly vehicleService: VehiclesService,
  ) {}

  async create(createRotesDto: CreateRoteDto): Promise<Rote> {
    const parseObject = new ParseObjectIdPipe();

    //Business Rules
    //1º - Validate if the vehicle exists
    const vehicle = await this.vehicleService.findOne(
      parseObject.transform(createRotesDto.vehicle),
    );
    if (!vehicle) {
      throw new NotFoundException({
        message: "Vehicle doesn't exists, enter a valid vehicle.",
      });
    }

    //2º - Validate if the user exists
    const user = await this.userService.findOne(
      parseObject.transform(createRotesDto.user),
    );

    if (!user) {
      throw new NotFoundException({
        message: "User doesn't exists, enter a valid user.",
      });
    }

    /*
    var initRote = new Rote();
    //convert date
    //var initialDate = new Date(createRotesDto.initialDateRote);
    const initDate = new Date();
    initRote.initialDateRote = initDate;
    initRote.year = +initDate.getFullYear().toString();
    initRote.month = +initDate.getMonth().toString() + 1;
    initRote.day = +initDate.getDate().toString();

    //if finish flag is equals to true, then close the rote
    if (createRotesDto.finish_flag) {
      initRote.finalDateRote = initRote.initialDateRote;
    }

    initRote.cost = createRotesDto.cost;
    initRote.distance = createRotesDto.distance;
    initRote.duration = createRotesDto.duration;
    initRote.finish_flag = createRotesDto.finish_flag;

    initRote.user = createRotesDto.user.toString();
    initRote.vehicle = createRotesDto.vehicle.toString();
    */

    const initDate = new Date();
    const rote = {
      year: +initDate.getFullYear(),
      month: +initDate.getMonth() + 1,
      day: +initDate.getDate(),
      cost: createRotesDto.cost,
      distance: createRotesDto.distance,
      duration: createRotesDto.duration,
      finish_flag: createRotesDto.finish_flag,
      user: createRotesDto.user.toString(),
      vehicle: createRotesDto.vehicle.toString(),
    };

    const createRote = new this.roteModel(rote);
    return createRote.save();
  }

  //Return all the Rotes in the DB
  //Later will add filters to the service
  async findAll(page: number, perPage: number, filterRote: FilterRoteDto) {
    var filter = {};

    if (filterRote.user) {
      console.log('Entrei no user id');
      Object.assign(filter, { user: filterRote.user });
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
      .skip((page - 1) * perPage)
      .limit(perPage);
    return { results };
  }

  //Return one Rote
  async findOne(id: string) {
    //Business Rule
    //1º Check if exist the Rote
    const rote = this.roteModel.findById(id);
    if (!rote) {
      return null;
    }

    return rote;
  }

  //Update the Rote
  async update(id: string, updateRoteDto: UpdateRoteDto): Promise<Rote> {
    //Business Rule
    //Finish_flag field only be update to false
    if (updateRoteDto.finish_flag) {
      return null;
    }

    return this.roteModel.findByIdAndUpdate({ _id: id }, updateRoteDto, {
      new: true,
    });
  }

  //Delete the Rote
  async remove(id: string) {
    return this.roteModel.findByIdAndDelete({ _id: id });
  }
}
