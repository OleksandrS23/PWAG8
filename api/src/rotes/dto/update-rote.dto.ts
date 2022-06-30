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
  /*´
  @IsOptional()
  @IsPositive()
  cost: number;

  @IsOptional()
  @IsPositive()
  distance: number;

  @IsOptional()
  @IsPositive()
  duration: number;
  */
  @IsBoolean()
  @IsNotEmpty()
  finish_flag: boolean;
}
