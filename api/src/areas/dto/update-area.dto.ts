import { IsEnum, IsNotEmpty, IsOptional, IsPositive } from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdateAreaDto {
  @IsNotEmpty()
  name: string;

  @Transform(({ value }) => parseFloat(value))
  @IsNotEmpty()
  @IsPositive()
  price: string;
}
