import { PartialType } from '@nestjs/mapped-types';
import { CreateRoteDto } from './create-rote.dto';
import {
  IsPositive,
  Length,
  Matches,
  Max,
  IsMongoId,
  IsBoolean,
  IsDate,
  IsNotEmpty,
  IsOptional,
} from 'class-validator';

export class UpdateRoteDto extends PartialType(CreateRoteDto) {
  @IsPositive()
  @IsNotEmpty()
  cost: number;

  @IsPositive()
  @IsNotEmpty()
  distance: number;

  @IsPositive()
  @IsNotEmpty()
  duration: number;

  @IsBoolean()
  @IsNotEmpty()
  finish_flag: boolean;
}
