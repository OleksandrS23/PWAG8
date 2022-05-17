import { IsEnum, IsNotEmpty, IsOptional, IsPositive } from 'class-validator';

export class UpdateAreaDto {
  @IsOptional()
  name: string;

  @IsOptional()
  @IsPositive()
  price: string;

  @IsOptional()
  polygon: string;
}
