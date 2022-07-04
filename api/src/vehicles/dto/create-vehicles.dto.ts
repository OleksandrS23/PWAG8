import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  Length,
  ValidateNested,
} from 'class-validator';
import mongoose from 'mongoose';
import { Location } from '../../utils/location.schema';

export class CreateVehiclesDto {
  @ApiProperty({
    description: 'Visual Identifier of the Vehicle',
    type: String,
    default: 'ADF-12312',
  })
  @Length(5, 20)
  nQuadro: string;

  @ApiProperty({
    description: 'Vehicle Type Identifier',
    type: String,
    default: '62a26d0ab97bef4ae039946d',
  })
  @IsNotEmpty()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  tipo: mongoose.Types.ObjectId;

  @ApiProperty({
    description: 'Last Position of the Vehicle',
    type: Location,
  })
  @Transform(({ value }) => value || { type: 'Point', coordinates: [0, 0] })
  @ValidateNested()
  @Type((t) => Location)
  lastPosition: Location;

  @ApiProperty({
    description: 'State of the Vehicle',
    type: String,
    default: 'Disponível',
  })
  @IsOptional()
  @IsIn(['Disponível', 'Ocupada', 'Avariada'])
  estado: string = 'Disponível';
}
