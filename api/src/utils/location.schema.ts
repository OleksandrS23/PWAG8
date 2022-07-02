import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsDefined,
  IsIn,
  IsNotEmpty,
  IsNumber,
} from 'class-validator';

export class Location {
  @ApiProperty({
    description: 'Type of Coordinate',
    default: 'Point',
  })
  @IsDefined()
  @IsNotEmpty()
  @IsIn(['Point'])
  type: string;

  @ApiProperty({
    description: 'Coordinates',
    default: [1, 2],
  })
  @IsDefined()
  @IsNotEmpty()
  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(2)
  @IsNumber({}, { each: true })
  coordinates: number[];
}
