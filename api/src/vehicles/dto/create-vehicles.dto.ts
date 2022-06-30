import { Transform, Type } from 'class-transformer';
import {
  IsEnum,
  IsIn,
  IsNotEmpty,
  IsOptional,
  Length,
  ValidateNested,
} from 'class-validator';
import mongoose from 'mongoose';
import { Location } from 'src/utils/location.schema';

export class CreateVehiclesDto {
  @Length(5, 20)
  nQuadro: string;

  @IsNotEmpty()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  tipo: mongoose.Types.ObjectId;

  @Transform(({ value }) => value || { type: 'Point', coordinates: [0, 0] })
  @ValidateNested()
  @Type((t) => Location)
  lastPosition: Location;

  @IsOptional()
  @IsIn(['Disponível', 'Ocupada', 'Avariada'])
  estado: string = 'Disponível';
}
