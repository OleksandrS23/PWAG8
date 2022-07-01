import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

class Coordinate {
  @ApiProperty({
    description: 'Coordinates of the Polygon',
    default: [[1, 2]],
  })
  @IsNotEmpty()
  @Transform(({ value }) => [parseFloat(value[0]), parseFloat(value[1])])
  coordinates: Array<[number, number]>;
}

class Polygon {
  @ApiProperty({
    description: 'Coordinate Type',
    default: 'Polygon',
  })
  @IsNotEmpty()
  @IsEnum({ type: 'Polygon' })
  type: string;

  @ApiProperty({
    description: 'Coordinates of the Polygon',
    default: [[1, 2]],
  })
  @IsNotEmpty()
  coordinates: Array<Coordinate>;
}

export class CreateAreaDto {
  @ApiProperty({
    description: 'Area Name',
    default: 'Area Test',
  })
  @IsNotEmpty()
  name: string;

  @Transform(({ value }) => parseFloat(value))
  @IsNotEmpty()
  @IsPositive()
  price: number;

  @ApiProperty({
    description: 'Polygon Object',
  })
  @IsNotEmpty()
  polygon: Polygon;
}
