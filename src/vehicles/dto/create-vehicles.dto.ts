import { Transform } from 'class-transformer';
import { IsNotEmpty, Length, Min } from 'class-validator';
import mongoose from 'mongoose';

export class CreateVehiclesDto {
  @Length(5, 20)
  nQuadro: string;

  @Min(0)
  taxa: number;

  @IsNotEmpty()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  tipo: mongoose.Types.ObjectId;
}