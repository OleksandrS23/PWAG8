import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';
import { Rote } from 'src/rotes/schema/rote.schema';

class Location {
  @Prop({ enum: ['Point'] })
  type: string;

  @Prop()
  coordinates: [number, number];
}

@Schema({ timestamps: true })
export class Position extends Document {
  /*
  @Prop({
    type: Types.ObjectId,
    ref: Rote.name,
  })
  rote: string;
  */

  @Prop()
  location: Location;

  @Prop()
  timestamp: Date;
}

export const PositionSchema = SchemaFactory.createForClass(Position);
PositionSchema.index({ rote: 1 });
