import { IsIn, IsBoolean, Min, ValidateNested } from 'class-validator';
import { Position } from 'src/positions/schemas/position.schema';
import { userType } from 'src/users/schemas/user.schema';

export class UpdateVehicleDto {
  @Min(0)
  taxa: number;

  @IsIn(["Disponível", "Ocupada", "Avariada"])
  reservada: boolean;

  @IsBoolean()
  estado: string;

  @Min(0)
  tempoReservada: number;

  @ValidateNested()
  utilizadorReserva: userType

  @ValidateNested()
  lastPosition: Position
}