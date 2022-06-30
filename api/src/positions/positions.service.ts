import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePositionDto } from './dto/create-position.dto';
import { UpdatePositionDto } from './dto/update-position.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RotesService } from 'src/rotes/rotes.service';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';
import { Position } from './schemas/position.schema';
import { AreaService } from 'src/areas/areas.service';
import { Location } from 'src/utils/location.schema';
import { getDistanceBetweenPoints } from 'get-distance-between-points';
import { UpdateRoteDto } from 'src/rotes/dto/update-rote.dto';
import { UsersService } from 'src/users/users.service';
import { Rote } from 'src/rotes/schema/rote.schema';

const _ = require('lodash');

@Injectable()
export class PositionsService {
  constructor(
    @InjectModel(Position.name)
    private positionModel: Model<Position>,
    private readonly roteService: RotesService,
    private readonly areaService: AreaService,
    private readonly userService: UsersService,
  ) {}

  //Create Position
  async create(createPositionDto: CreatePositionDto, user: any): Promise<Rote> {
    //Parse Object Id
    const parseObject = new ParseObjectIdPipe();
    //Business Rule
    //Check the user
    const u = await this.userService.findByHash(user.userId);
    //Check if the rote exists
    const r = await this.roteService.findOne(
      parseObject.transform(createPositionDto.rote),
      user,
    );

    //Calculate the cost of the trip
    let cost: number = r.cost;
    let distance: number = r.distance;
    let duration: number = r.duration;
    let locationBefore = null;

    for (let i = 0; i < createPositionDto.location.length; i++) {
      if (i != 0) {
        //calculate distance
        let distanceBetween2Points = getDistanceBetweenPoints(
          locationBefore.coordinates[0],
          locationBefore.coordinates[1],
          createPositionDto.location[i].coordinates[0],
          createPositionDto.location[i].coordinates[1],
        );

        distance += distanceBetween2Points;
      }

      locationBefore = createPositionDto.location[i];

      //Calculate the Cost
      const a = await this.areaService.checkPointWithinArea(
        createPositionDto.location[i],
      );
      cost += a;

      //Calculate the duration
      duration++;
    }

    //Create Position
    const createPosition = new this.positionModel(createPositionDto);
    await createPosition.save();

    //Save Route
    return await this.roteService.updateRouteForPosition(r);

    /*
    //Update Route
    const updateRote: UpdateRoteDto = new UpdateRoteDto();
    updateRote.cost = parseFloat(cost.toFixed(2));
    updateRote.distance = Math.round(distance);
    updateRote.duration = duration;

    return await this.roteService.update(
      parseObject.transform(createPositionDto.rote),
      updateRote,
      user,
    );
    */
  }

  async findAllPositionsFromOneRote(rote: string, user: any) {
    //Parse Object Id
    const parseObject = new ParseObjectIdPipe();
    //Business Rule
    //Check the user
    const u = await this.userService.findByHash(user.userId);
    //Check if the rote exists
    const r = await this.roteService.findOne(parseObject.transform(rote), user);
    const p = await this.positionModel
      .find(
        {
          rote: parseObject.transform(rote),
        },
        '_id location timestamp',
      )
      .exec();

    return {
      rote: r[0],
      locations: _.flattenDepth(
        p.map(function (obj) {
          return obj.location.map(function (cord) {
            return {
              timestamp: obj.timestamp,
              point: cord.coordinates.map(function (xAndY) {
                return xAndY;
              }),
            };
          });
        }),
        1,
      ),
    };
  }

  async removePositionsFromOneRote(rote: string) {
    //Parse Object Id
    const parseObject = new ParseObjectIdPipe();
    //Business Rule
    //Check if the rote exists
    return await this.positionModel.deleteMany({
      rote: parseObject.transform(rote),
    });
  }

  //delete positions for a Route
  async deletePositionsForARoute(route: string) {
    //Parse Object Id
    const parseObject = new ParseObjectIdPipe();

    return this.positionModel.deleteMany({
      rote: parseObject.transform(route),
    });
  }
}
