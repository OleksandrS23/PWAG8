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
import { Location } from 'src/utils/location.schema';

export class UpdateVehiclesDto {
  @IsOptional()
  @IsBoolean()
  reservada: boolean;

  @IsIn(['Disponível', 'Ocupada', 'Avariada'])
  estado: string;

  @IsOptional()
  @Min(0)
  tempoReservada: number;

  @IsOptional()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  utilizadorReserva: mongoose.Types.ObjectId;

  @IsOptional()
  @ValidateNested()
  @Type((t) => Location)
  lastPosition: Location;
}
