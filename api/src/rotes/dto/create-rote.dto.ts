import { Transform } from 'class-transformer';
import {
  IsPositive,
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsMimeType,
  IsNumber,
} from 'class-validator';
import mongoose from 'mongoose';

export class CreateRoteDto {
  @IsOptional()
  year: number;

  @IsOptional()
  month: number;

  @IsOptional()
  day: number;

  @IsOptional()
  cost: number = 0;

  @IsOptional()
  distance: number = 0;

  @IsOptional()
  duration: number = 0;

  @IsBoolean()
  @IsNotEmpty()
  finish_flag: boolean = false;

  @IsNotEmpty()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  vehicle: mongoose.Types.ObjectId;
}
