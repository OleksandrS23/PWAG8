import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsIn,
  IsBoolean,
  Min,
  ValidateNested,
  IsNotEmpty,
  IsOptional,
} from 'class-validator';
import mongoose from 'mongoose';
import { Location } from '../../utils/location.schema';

export class UpdateVehiclesDto {
  @ApiProperty({
    description: 'Reserved State of the Vehicle',
    type: Boolean,
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  reservada: boolean;

  @ApiProperty({
    description: 'State of the Vehicle',
    type: String,
    default: 'Disponível',
  })
  @IsIn(['Disponível', 'Ocupada', 'Avariada'])
  estado: string;

  @ApiProperty({
    description: 'Reserved Time of the Vehicle',
    type: String,
    default: '18-19-2022',
  })
  @IsOptional()
  @Min(0)
  tempoReservada: number;

  @ApiProperty({
    description: 'Unique identifier of the User which reserves the Vehicle',
    type: String,
    default: '62991d98f8fcf94e9c26513f',
  })
  @IsOptional()
  //@Transform(({ value }) => new mongoose.Types.ObjectId(value))
  utilizadorReserva: String;

  @ApiProperty({
    description: 'Last Position of the Vehicle',
    type: Location,
  })
  @IsOptional()
  @ValidateNested()
  @Type((t) => Location)
  lastPosition: Location;
}
