import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty } from 'class-validator';
import mongoose from 'mongoose';
import { Position } from '../entities/position.entity';

class Location {
  @IsNotEmpty()
  @IsEnum({ type: 'Point' })
  type: string;

  @IsNotEmpty()
  coordinates: [number, number];
}

export class CreatePositionDto {
  @IsNotEmpty()
  location: Array<Location>;

  @IsNotEmpty()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  rote: mongoose.Types.ObjectId;
}
