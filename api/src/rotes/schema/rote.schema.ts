import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import mongoose, { Document, Types } from 'mongoose';
import { User, UserSchema } from '../../users/schemas/user.schema';
import { Vehicle } from '../../vehicles/schema/vehicles.schema';

@Schema({ timestamps: true })
export class Rote extends Document {
  @ApiProperty({
    description: 'Year of the Route',
    type: Number,
    default: 2022,
  })
  @Prop()
  year: number;

  @ApiProperty({
    description: 'Month of the Route',
    type: Number,
    default: 6,
  })
  @Prop()
  month: number;

  @ApiProperty({
    description: 'Day of the Route',
    type: Number,
    default: 20,
  })
  @Prop()
  day: number;

  @ApiProperty({
    description: 'Cost of the Route',
    type: Number,
    default: 0.5,
  })
  @Prop()
  cost: number;

  @ApiProperty({
    description: 'Distance of the Route (in meters)',
    type: Number,
    default: 1000,
  })
  @Prop()
  distance: number;

  @ApiProperty({
    description: 'Duration of the Route (in seconds)',
    type: Number,
    default: 60,
  })
  @Prop()
  duration: number;

  @ApiProperty({
    description: 'Finish Flag, indicates if the route is to closed or not.',
    type: Boolean,
    default: false,
  })
  @Prop()
  finish_flag: boolean;

  @ApiProperty({
    description: 'Date when the route was closed.',
    type: Date,
  })
  @Prop()
  finalDateRote: Date;

  @ApiProperty({
    description: 'Date when the route was initiated.',
    type: Date,
  })
  @Prop()
  initialDateRote: Date;

  //add the User Model
  @ApiProperty({
    description: 'Unique identifier of the model',
    type: User,
  })
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: User.name,
  })
  user: User;

  @ApiProperty({
    description: 'Unique identifier of the vehicle',
    type: Vehicle,
  })
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: Vehicle.name,
  })
  vehicle: Vehicle;
}

export const RoteSchema = SchemaFactory.createForClass(Rote);
RoteSchema.index({ user: 1 });
RoteSchema.index({ vehicle: 1 });
