import { PartialType } from '@nestjs/mapped-types';
import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, Length, IsEnum, IsNotEmpty } from 'class-validator';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto {
  @ApiProperty({
    description: 'Name User',
    type: String,
    default: 'User Name',
  })
  @IsOptional()
  @Length(4, 150)
  name: string;

  @ApiProperty({
    description: 'Birthday Date',
    type: String,
    default: '1995-05-28',
  })
  @IsOptional()
  @Length(0, 150)
  date: string;

  @ApiProperty({
    description: 'Password',
    type: String,
    default: 'XYZ',
  })
  @IsOptional()
  @Length(6, 150)
  password: string;

  @ApiProperty({
    description: 'User Type',
    type: String,
    default: 'Admin',
  })
  @IsOptional()
  @IsEnum(['Admin', 'User'])
  userType: string;
}
