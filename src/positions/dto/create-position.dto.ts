import { IsEnum, IsNotEmpty } from 'class-validator';
import { Position } from '../entities/position.entity';

class Location {
  @IsNotEmpty()
  @IsEnum({ type: 'Point' })
  type: string;

  @IsNotEmpty()
  coordinates: [number, number];
}

export class CreatePositionDto {
  @IsNotEmpty()
  location: Array<Location>;

  @IsNotEmpty()
  rote: string;
}
