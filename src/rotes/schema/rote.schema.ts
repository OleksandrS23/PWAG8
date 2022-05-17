import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Rote extends Document {
  @Prop()
  year: number;

  @Prop()
  month: number;

  @Prop()
  day: number;

  @Prop()
  cost: number;

  @Prop()
  distance: number;

  @Prop()
  duration: number;

  @Prop()
  finish_flag: boolean;

  @Prop()
  finalDateRote: Date;

  @Prop()
  initialDateRote: Date;

  //add the User Model
  @Prop({ type: mongoose.Schema.Types.ObjectId })
  user: string;

  //add the Vehicle Model
  @Prop({ type: mongoose.Schema.Types.ObjectId })
  vehicle: string;
}

export const RoteSchema = SchemaFactory.createForClass(Rote);
RoteSchema.index({ user: 1 });
RoteSchema.index({ vehicle: 1 });
