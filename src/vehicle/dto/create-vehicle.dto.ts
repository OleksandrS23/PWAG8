import { Length, Min } from 'class-validator';

export class CreateVehicleDto {
  @Length(5, 20)
  nQuadro: string;

  @Min(0)
  taxa: number;

  tipo: string;
}