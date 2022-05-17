import { PartialType } from '@nestjs/mapped-types';
import { IsEnum, IsNotEmpty } from 'class-validator';
import { CreatePositionDto } from './create-position.dto';

class Location {
  @IsNotEmpty()
  @IsEnum({ type: 'Point' })
  type: string;

  @IsNotEmpty()
  coordinates: [number, number];
}

export class UpdatePositionDto extends PartialType(CreatePositionDto) {
  @IsNotEmpty()
  location: Array<Location>;

  @IsNotEmpty()
  rote: string;
}
