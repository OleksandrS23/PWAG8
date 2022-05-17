import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RotesService } from 'src/rotes/rotes.service';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';

import { CreatePositionDto } from './dto/create-position.dto';
//import { UpdatePositionDto } from './dto/update-position.dto';
import { Position } from './schemas/position.schema';

@Injectable()
export class PositionsService {
  constructor(
    @InjectModel(Position.name)
    private positionModel: Model<Position>,
    private readonly roteService: RotesService,
  ) {}

  //Create Position
  async create(createPositionDto: CreatePositionDto) {
    //Parse Object Id
    const parseObject = new ParseObjectIdPipe();
    //Business Rule
    //Check if the rote exists
    const rote = this.roteService.findOne(
      parseObject.transform(createPositionDto.rote),
    );

    if (rote) {
      return null;
    }

    const createPosition = new this.positionModel(createPositionDto);
    return createPosition.save();
  }

  async findAllPositionsFromOneRote(rote: string) {
    //Parse Object Id
    const parseObject = new ParseObjectIdPipe();
    //Business Rule
    //Check if the rote exists
    const r = this.roteService.findOne(parseObject.transform(rote));

    if (r) {
      return null;
    }

    return await this.positionModel.find({ rote: rote });
  }

  /*
  findOne(id: number) {
    return `This action returns a #${id} position`;
  }

  update(id: number, updatePositionDto: UpdatePositionDto) {
    return `This action updates a #${id} position`;
  }
  */

  async removePositionsFromOneRote(rote: string) {
    //Parse Object Id
    const parseObject = new ParseObjectIdPipe();
    //Business Rule
    //Check if the rote exists
    const r = this.roteService.findOne(parseObject.transform(rote));

    if (r) {
      return null;
    }

    return await this.positionModel.deleteMany({ rote: rote });
  }
}
