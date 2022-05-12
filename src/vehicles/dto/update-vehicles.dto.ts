import { IsIn, IsBoolean, Min, ValidateNested } from 'class-validator';
import { Position } from 'src/positions/schemas/position.schema';

export class UpdateVehiclesDto {
  @Min(0)
  taxa: number;

  @IsBoolean()
  reservada: boolean;

  @IsIn(["Disponível", "Ocupada", "Avariada"])
  estado: string;

  @Min(0)
  tempoReservada: number;

  utilizadorReserva: string

  @ValidateNested()
  lastPosition: Position
}