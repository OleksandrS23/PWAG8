import { Transform } from 'class-transformer';
import { IsPositive, IsBoolean, IsNotEmpty, IsOptional } from 'class-validator';
import mongoose from 'mongoose';

export class CreateRoteDto {
  @IsOptional()
  year: number;

  @IsOptional()
  month: number;

  @IsOptional()
  day: number;

  @IsPositive()
  @IsOptional()
  cost: number;

  @IsPositive()
  @IsOptional()
  distance: number;

  @IsPositive()
  @IsOptional()
  duration: number;

  @IsBoolean()
  @IsNotEmpty()
  finish_flag: boolean;

  @IsNotEmpty()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  user: mongoose.Types.ObjectId;

  @IsNotEmpty()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  vehicle: mongoose.Types.ObjectId;
}
