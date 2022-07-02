import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsNotEmpty,
  Length,
  Matches,
  Max,
  IsOptional,
  IsBoolean,
} from 'class-validator';
import mongoose, { Types } from 'mongoose';

export class CreateWalletDto {
  @ApiProperty({
    description: 'Wallet Name',
    type: String,
    default: 'Wallet',
  })
  @Length(4, 150)
  name: string;

  @ApiProperty({
    description: 'Wallet Card Number',
    type: Number,
    default: 1239091247123,
  })
  @Matches(/^([0-9]{16})$/)
  cardNumber: number;

  @ApiProperty({
    description: 'Card Valid Date',
    type: String,
    default: '02/04',
  })
  @Matches(/^([0-1][0-9]\/[0-9][0-9])$/)
  validDate: string;

  @ApiProperty({
    description: 'Card Code',
    type: Number,
    default: 123,
  })
  @Matches(/^([0-9]{3})$/)
  cvc: number;

  @ApiProperty({
    description: 'Wallet Value',
    type: Number,
    default: 1,
  })
  @Length(0, 150)
  value: string;

  @ApiProperty({
    description: 'Is the Default Wallet',
    type: Boolean,
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  default?: boolean = false;
}
