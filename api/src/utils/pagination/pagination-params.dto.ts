import { IsNumber, Min, IsOptional, Max, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class PaginationParamsDto {
  @ApiProperty({
    description: 'Page of the search',
    type: Number,
    default: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page: number = 1;

  @ApiProperty({
    description: 'Return number of elements in the Page',
    type: Number,
    default: 20,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(50)
  perPage: number = 15;

  @ApiProperty({
    description: 'Identifier of the Vehicle',
    type: String,
    default: 'ASD-1234',
  })
  @IsOptional()
  @Type(() => String)
  @IsString()
  nQuadro: string;
}
