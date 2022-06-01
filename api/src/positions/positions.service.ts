import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePositionDto } from './dto/create-position.dto';
import { UpdatePositionDto } from './dto/update-position.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RotesService } from 'src/rotes/rotes.service';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';
import { Position } from './schemas/position.schema';

@Injectable()
export class PositionsService {
  constructor(
    @InjectModel(Position.name)
    private positionModel: Model<Position>,
    private readonly roteService: RotesService,
  ) {}

  //Create Position
  async create(createPositionDto: CreatePositionDto, user: any) {
    //Parse Object Id
    const parseObject = new ParseObjectIdPipe();
    //Business Rule
    //Check if the rote exists
    await this.roteService.findOne(
      parseObject.transform(createPositionDto.rote),
      user,
    );

    const createPosition = new this.positionModel(createPositionDto);
    return (await createPosition.save()).populate({
      path: 'rote',
      populate: [
        {
          path: 'vehicle',
          populate: { path: 'tipo' },
        },
        {
          path: 'user',
          select: '_id name userType',
        },
      ],
    });
  }

  async findAllPositionsFromOneRote(rote: string, user: any) {
    //Parse Object Id
    const parseObject = new ParseObjectIdPipe();
    //Business Rule
    //Check if the rote exists
    const r = await this.roteService.findOne(parseObject.transform(rote), user);
    const p = await this.positionModel
      .find(
        {
          rote: parseObject.transform(rote),
        },
        '_id location',
      )
      .exec();

    return {
      rote: r[0],
      locations: p.map(function (obj) {
        return obj.location.map(function (cord) {
          return cord.coordinates.map(function (xAndY) {
            return xAndY;
          });
        });
      }),
    };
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
    return await this.positionModel.deleteMany({
      rote: parseObject.transform(rote),
    });
  }
}
