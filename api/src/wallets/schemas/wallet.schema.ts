import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';
import { User } from 'src/users/schemas/user.schema';

@Schema({ timestamps: true })
export class Wallet extends Document {
  @Prop()
  name: string;

  @Prop()
  cardNumber: number;

  @Prop()
  validDate: string;

  @Prop()
  cvc: number;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: User.name,
  })
  user: User;

  @Prop()
  value: number;

  @Prop({ default: false })
  default: Boolean;
}

export const WalletSchema = SchemaFactory.createForClass(Wallet);
