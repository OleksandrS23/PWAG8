import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document,Types } from 'mongoose';

@Schema({ timestamps: true })
export class Wallet extends Document {

  @Prop()
  date: Date;

  @Prop()
  name: string;

  @Prop()
  user: Types.ObjectId;

  @Prop()
  value: number;
}

export const WalletSchema = SchemaFactory.createForClass(Wallet);