import { IsOptional } from 'class-validator';

export class FilterRoteDto {
  @IsOptional()
  user: string;

  @IsOptional()
  vehicle: string;

  @IsOptional()
  finish_flag: string;
}
