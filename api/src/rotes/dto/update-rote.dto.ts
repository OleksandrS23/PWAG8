import { PartialType } from '@nestjs/mapped-types';
import { CreateRoteDto } from './create-rote.dto';
import { IsBoolean, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateRoteDto extends PartialType(CreateRoteDto) {
  @ApiProperty({
    description: 'Finish Flag, indicates if the route is to closed or not.',
    type: Boolean,
    default: false,
  })
  @IsBoolean()
  @IsNotEmpty()
  finish_flag: boolean;
}
