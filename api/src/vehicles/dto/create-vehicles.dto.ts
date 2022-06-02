import { Transform } from 'class-transformer';
import { IsNotEmpty, Length, Min, ValidateNested } from 'class-validator';
import mongoose from 'mongoose';
import { Location } from 'src/utils/location.schema';

export class CreateVehiclesDto {
  @Length(5, 20)
  nQuadro: string;

  @IsNotEmpty()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  tipo: mongoose.Types.ObjectId;

  @ValidateNested()
  lastPosition: Location;
}
