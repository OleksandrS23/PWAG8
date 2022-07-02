import { ApiProperty } from '@nestjs/swagger';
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
  @ApiProperty({
    description: 'Year of the Route',
    type: Number,
    default: 2022,
    required: false,
  })
  @IsOptional()
  year: number;

  @ApiProperty({
    description: 'Month of the Route',
    type: Number,
    default: 6,
    required: false,
  })
  @IsOptional()
  month: number;

  @ApiProperty({
    description: 'Day of the Route',
    type: Number,
    default: 20,
    required: false,
  })
  @IsOptional()
  day: number;

  @ApiProperty({
    description: 'Cost of the Route',
    type: Number,
    default: 0.5,
    required: false,
  })
  @IsOptional()
  cost: number = 0;

  @ApiProperty({
    description: 'Distance of the Route (in meters)',
    type: Number,
    default: 1000,
    required: false,
  })
  @IsOptional()
  distance: number = 0;

  @ApiProperty({
    description: 'Duration of the Route (in seconds)',
    type: Number,
    default: 60,
    required: false,
  })
  @IsOptional()
  duration: number = 0;

  @ApiProperty({
    description: 'Finish Flag, indicates if the route is to closed or not.',
    type: Boolean,
    default: false,
  })
  @IsBoolean()
  @IsNotEmpty()
  finish_flag: boolean = false;

  @ApiProperty({
    description: 'Unique identifier of the Vehicle',
    type: String,
  })
  @IsNotEmpty()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  vehicle: mongoose.Types.ObjectId;
}
