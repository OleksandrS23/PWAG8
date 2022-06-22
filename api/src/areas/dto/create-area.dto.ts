import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsOptional, IsPositive } from 'class-validator';

class Coordinate {
  @IsNotEmpty()
  @Transform(({ value }) => [parseFloat(value[0]), parseFloat(value[1])])
  coordinates: Array<[number, number]>;
}

class Polygon {
  @IsNotEmpty()
  @IsEnum({ type: 'Polygon' })
  type: string;

  @IsNotEmpty()
  coordinates: Array<Coordinate>;
}

export class CreateAreaDto {
  @IsNotEmpty()
  name: string;

  @Transform(({ value }) => parseFloat(value))
  @IsNotEmpty()
  @IsPositive()
  price: number;

  @IsNotEmpty()
  polygon: Polygon;
}
