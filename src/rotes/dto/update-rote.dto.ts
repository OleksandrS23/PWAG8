import { PartialType } from '@nestjs/mapped-types';
import { Position } from 'src/positions/entities/position.entity';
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
  @IsOptional()
  cost: number;

  @IsPositive()
  @IsOptional()
  distance: number;

  @IsPositive()
  @IsOptional()
  duration: number;

  @IsBoolean()
  @IsNotEmpty()
  finish_flag: boolean;

  @IsDate()
  @IsOptional()
  finalDateRote: Date;

  @IsDate()
  @IsNotEmpty()
  initialDateRote: Date;
}
