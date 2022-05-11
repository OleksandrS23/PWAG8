import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

import { CreateRoteDto } from './dto/create-rote.dto';
import { UpdateRoteDto } from './dto/update-rote.dto';
import { Rote } from './schema/rote.schema';

@Injectable()
export class RotesService {
  constructor(
    @InjectModel(Rote.name)
    private roteModel: Model<Rote>,
  ) {}

  async create(createRotesDto: CreateRoteDto): Promise<Rote> {
    const createRote = new this.roteModel(createRotesDto);
    return createRote.save();
  }

  async findAll() {
    const query = this.roteModel.find();
    const results = await query.clone();
    return { results };
  }

  findOne(id: number) {
    return `This action returns a #${id} rote`;
  }

  update(id: number, updateRoteDto: UpdateRoteDto) {
    return `This action updates a #${id} rote`;
  }

  remove(id: number) {
    return `This action removes a #${id} rote`;
  }
}
