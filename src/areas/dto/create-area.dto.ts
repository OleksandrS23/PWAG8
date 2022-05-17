import { IsEnum, IsNotEmpty, IsPositive } from 'class-validator';

export class CreateAreaDto {
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  @IsPositive()
  price: string;

  @IsNotEmpty()
  polygon: string;
}
