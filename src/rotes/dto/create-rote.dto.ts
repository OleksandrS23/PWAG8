import { Position } from 'src/positions/entities/position.entity';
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

export class CreateRoteDto {
  @IsMongoId()
  id: number;

  @IsNotEmpty()
  @IsPositive()
  @Length(4)
  year: number;

  @IsPositive()
  @Length(2)
  @IsNotEmpty()
  month: number;

  @IsPositive()
  @Length(2)
  @IsNotEmpty()
  day: number;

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

  //@IsMongoId()
  //@IsNotEmpty()
  //user: string;

  //@IsMongoId()
  //@IsNotEmpty()
  //vehicle: string;
}
