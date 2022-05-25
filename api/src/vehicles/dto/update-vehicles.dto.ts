import { Transform } from 'class-transformer';
import { IsIn, IsBoolean, Min, ValidateNested, IsNotEmpty } from 'class-validator';
import mongoose, { ObjectId } from 'mongoose';
import { Position } from 'src/positions/schemas/position.schema';
import { VehicleType } from 'src/vehicleType/schema/vehicleType.schema';

export class UpdateVehiclesDto {
  @Min(0)
  taxa: number;

  @IsBoolean()
  reservada: boolean;

  @IsIn(["Disponível", "Ocupada", "Avariada"])
  estado: string;

  @Min(0)
  tempoReservada: number;

  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  utilizadorReserva: mongoose.Types.ObjectId;

  @ValidateNested()
  lastPosition: Position

  @IsNotEmpty()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  tipo: mongoose.Types.ObjectId;
}