import { Length, Min, ValidateNested } from 'class-validator';
import { VehicleType } from 'src/vehicleType/schema/vehicleType.schema';

export class CreateVehicleDto {
  @Length(5, 20)
  nQuadro: string;

  @Min(0)
  taxa: number;

  @ValidateNested()
  tipo: VehicleType;
}