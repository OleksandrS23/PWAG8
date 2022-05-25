import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document,Types } from 'mongoose';
import { User } from 'src/users/schemas/user.schema';

@Schema({ timestamps: true })
export class Wallet extends Document {

  @Prop()
  date: Date;

  @Prop()
  name: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: User.name
  })
  user: User;

  @Prop()
  value: number;
}

export const WalletSchema = SchemaFactory.createForClass(Wallet);