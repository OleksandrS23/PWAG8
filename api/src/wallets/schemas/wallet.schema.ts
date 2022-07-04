import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import mongoose, { Document, Types } from 'mongoose';
import { User } from '../../users/schemas/user.schema';

@Schema({ timestamps: true })
export class Wallet extends Document {
  @ApiProperty({
    description: 'Wallet Name',
    type: String,
    default: 'Wallet',
  })
  @Prop()
  name: string;

  @ApiProperty({
    description: 'Wallet Card Number',
    type: Number,
    default: 1239091247123,
  })
  @Prop()
  cardNumber: number;

  @ApiProperty({
    description: 'Card Valid Date',
    type: String,
    default: '02/04',
  })
  @Prop()
  validDate: string;

  @ApiProperty({
    description: 'Card Code',
    type: Number,
    default: 123,
  })
  @Prop()
  cvc: number;

  @ApiProperty({
    description: 'User Wallet',
    type: User,
  })
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: User.name,
  })
  user: User;

  @ApiProperty({
    description: 'Wallet Value',
    type: Number,
    default: 1,
  })
  @Prop()
  value: number;

  @ApiProperty({
    description: 'Is the Default Wallet',
    type: Boolean,
    default: true,
  })
  @Prop({ default: false })
  default: Boolean;
}

export const WalletSchema = SchemaFactory.createForClass(Wallet);
