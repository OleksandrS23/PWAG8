import { IsEnum, IsNotEmpty, IsOptional, IsPositive } from 'class-validator';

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

export class UpdateAreaDto {
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  @IsPositive()
  price: string;

  @IsNotEmpty()
  polygon: Polygon;
}
