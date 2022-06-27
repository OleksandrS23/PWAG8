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
  @Length(4, 150)
  name: string;

  @Matches(/^([0-9]{16})$/)
  cardNumber: number;

  @Matches(/^([0-1][0-9]\/[0-9][0-9])$/)
  validDate: string;

  @Matches(/^([0-9]{3})$/)
  cvc: number;

  /*
  @IsOptional()
  //@Transform(({ value }) => new mongoose.Types.ObjectId(value))
  user: String;
  */

  @Length(0, 150)
  value: string;

  @IsOptional()
  @IsBoolean()
  default?: boolean = false;
}
