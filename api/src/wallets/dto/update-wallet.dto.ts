import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, Length } from 'class-validator';

export class UpdateWalletDto {
  @ApiProperty({
    description: 'Wallet Name',
    type: String,
    default: 'Wallet',
  })
  @IsOptional()
  @Length(4, 150)
  name?: string;

  @ApiProperty({
    description: 'Wallet Value',
    type: Number,
    default: 1,
  })
  @IsOptional()
  @Length(0, 150)
  value?: string;

  @ApiProperty({
    description: 'Is the Default Wallet',
    type: Boolean,
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  default?: Boolean;
}
