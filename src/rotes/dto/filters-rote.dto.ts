import {
  IsPositive,
  IsBoolean,
  IsDate,
  IsNotEmpty,
  IsOptional,
} from 'class-validator';

export class FilterRoteDto {
  @IsOptional()
  user: string;

  @IsOptional()
  vehicle: string;

  @IsOptional()
  finish_flag: string;
}
