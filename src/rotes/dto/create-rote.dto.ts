import {
  IsPositive,
  IsBoolean,
  IsDate,
  IsNotEmpty,
  IsOptional,
} from 'class-validator';

export class CreateRoteDto {
  @IsOptional()
  year: number;

  @IsOptional()
  month: number;

  @IsOptional()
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

  @IsNotEmpty()
  user: string;

  @IsNotEmpty()
  vehicle: string;
}
