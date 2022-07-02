import { IsNotEmpty, IsPositive } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateAreaDto {
  @ApiProperty({
    description: 'Area Name',
    default: 'Area Test',
  })
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Area Price',
    default: 0.5,
  })
  @Transform(({ value }) => parseFloat(value))
  @IsNotEmpty()
  @IsPositive()
  price: string;
}
