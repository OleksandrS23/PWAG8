import { IsEnum, IsNotEmpty, IsPositive } from 'class-validator';

class Coordinate {
  @IsNotEmpty()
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

  @IsNotEmpty()
  @IsPositive()
  price: number;

  @IsNotEmpty()
  polygon: Polygon;
}
