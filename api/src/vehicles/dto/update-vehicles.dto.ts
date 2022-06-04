import { Transform, Type } from 'class-transformer';
import {
  IsIn,
  IsBoolean,
  Min,
  ValidateNested,
  IsNotEmpty,
} from 'class-validator';
import mongoose from 'mongoose';
import { Location } from 'src/utils/location.schema';

export class UpdateVehiclesDto {
  @IsBoolean()
  reservada: boolean;

  @IsIn(['Disponível', 'Ocupada', 'Avariada'])
  estado: string;

  @Min(0)
  tempoReservada: number;

  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  utilizadorReserva: mongoose.Types.ObjectId;

  @ValidateNested()
  @Type((t) => Location)
  lastPosition: Location;

  @IsNotEmpty()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  tipo: mongoose.Types.ObjectId;
}
