import { PartialType } from '@nestjs/mapped-types';
import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty } from 'class-validator';
import mongoose from 'mongoose';
import { CreatePositionDto } from './create-position.dto';

class Location {
  @IsNotEmpty()
  @IsEnum({ type: 'Point' })
  type: string;

  @IsNotEmpty()
  coordinates: [number, number];
}

export class UpdatePositionDto extends PartialType(CreatePositionDto) {
  @IsNotEmpty()
  location: Array<Location>;

  /*
  @IsNotEmpty()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  user: mongoose.Types.ObjectId;
  */
}
