import { PartialType } from '@nestjs/mapped-types';
import { IsOptional, Length, IsEnum, IsNotEmpty } from 'class-validator';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto {
  @IsOptional()
  @Length(4, 150)
  name: string;

  @IsOptional()
  @Length(0, 150)
  date: string;

  @IsOptional()
  @Length(6, 150)
  password: string;

  @IsOptional()
  @IsEnum(['Admin', 'User'])
  userType: String;
}
