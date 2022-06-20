import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  Query,
} from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

import { UsersService } from './../users/users.service';
import { User, userType } from 'src/users/schemas/user.schema';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';
import { VehiclesService } from 'src/vehicles/vehicles.service';
import { PaginationParamsDto } from 'src/utils/pagination/pagination-params.dto';

import { CreateAreaDto } from './dto/create-area.dto';
import { Area } from './schemas/area.schema';
import { UpdateAreaDto } from './dto/update-area.dto';
import { Location } from 'src/utils/location.schema';

@Injectable()
export class AreaService {
  constructor(
    @InjectModel(Area.name)
    private areaModel: Model<Area>,
  ) {}

  //Create a Area
  async create(createAreaDto: CreateAreaDto): Promise<Area> {
    let n = (Math.random() * 0xfffff * 1000000).toString(16);
    const randomColor = '#' + n.slice(0, 6);

    const createArea = new this.areaModel(createAreaDto);
    createArea.color = randomColor;
    return createArea.save();
  }

  //Return all the Areas in the DB
  //Later will add filters to the service
  async findAll(page: number, perPage: number, areaName?: string) {
    let findParams = {};
    if (areaName) findParams['name'] = { $regex: areaName, $options: 'i' };

    const query = this.areaModel.find(findParams);
    const results = await query
      .clone()
      .skip((page - 1) * perPage)
      .limit(perPage);
    return results;
  }

  async checkPointWithinArea(location: Location) {
    const loc = {
      polygon: {
        $geoIntersects: {
          $geometry: {
            type: location.type,
            coordinates: location.coordinates,
          },
        },
      },
    };

    const a = await this.areaModel.findOne(loc);
    if (a != null) {
      return a.price;
    }

    return 0;
  }

  //Return one Rote
  async findOne(id: string) {
    //Business Rule
    //1º Check if exist the Area
    const area = this.areaModel.findById(id);
    if (!area) {
      throw new NotFoundException(
        "The Area doesn't exist's. Pleasy, choose a valid area",
      );
    }

    return area;
  }

  //Update the Rote
  async update(id: string, updateAreaDto: UpdateAreaDto): Promise<Area> {
    //Business Rule
    //1º Check if exist the Area
    const area = await this.areaModel
      .findById(id, (err, result) => {
        if (err) {
          throw new InternalServerErrorException();
        }

        return this.areaModel.findByIdAndUpdate({ _id: id }, updateAreaDto, {
          new: true,
        });
      })
      .clone()
      .catch(function (err) {
        throw new InternalServerErrorException(err);
      });

    return this.areaModel.findByIdAndUpdate({ _id: id }, updateAreaDto, {
      new: true,
    });
  }

  //Delete the Rote
  async remove(id: string) {
    return this.areaModel.findByIdAndDelete({ _id: id });
  }
}
