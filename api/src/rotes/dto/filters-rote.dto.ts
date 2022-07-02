import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';

export class FilterRoteDto {
  @ApiProperty({
    description: 'Unique identifier of the User',
    type: String,
  })
  @IsOptional()
  user: string;

  @ApiProperty({
    description: 'Unique identifier of the Vehicle',
    type: String,
  })
  @IsOptional()
  vehicle: string;

  @ApiProperty({
    description: 'Finish Flag, indicates if the route is to closed or not.',
    type: String,
  })
  @IsOptional()
  finish_flag: string;
}
