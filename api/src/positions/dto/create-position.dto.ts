import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty } from 'class-validator';
import mongoose from 'mongoose';

class Location {
  @ApiProperty({
    description: 'Coordinate Type',
    default: 'Point',
  })
  @IsNotEmpty()
  @IsEnum({ type: 'Point' })
  type: string;

  @ApiProperty({
    description: 'Coordinates',
    default: [1, 2],
  })
  @IsNotEmpty()
  coordinates: [number, number];
}

export class CreatePositionDto {
  @ApiProperty({
    description: 'Array of Locations',
    type: Location,
    isArray: true,
  })
  @IsNotEmpty()
  location: Array<Location>;

  @ApiProperty({
    description: 'Unique identifier of the Route',
    type: String,
    default: '62bf891f85752063a9cc1e17',
  })
  @IsNotEmpty()
  @Transform(({ value }) => new mongoose.Types.ObjectId(value))
  rote: mongoose.Types.ObjectId;
}
