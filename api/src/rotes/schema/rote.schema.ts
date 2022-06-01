import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';
import { User } from 'src/users/schemas/user.schema';
import { Vehicle } from 'src/vehicles/schema/vehicles.schema';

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
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: User.name,
  })
  user: User;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: Vehicle.name,
  })
  vehicle: Vehicle;
}

export const RoteSchema = SchemaFactory.createForClass(Rote);
RoteSchema.index({ user: 1 });
RoteSchema.index({ vehicle: 1 });
