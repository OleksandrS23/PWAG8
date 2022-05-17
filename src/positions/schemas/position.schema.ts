import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { Rote } from 'src/rotes/entities/rote.entity';

class Location {
  @Prop({ enum: ['Point'] })
  type: string;

  @Prop()
  coordinates: [number, number];
}

@Schema({ timestamps: true })
export class Position extends Document {
  @Prop({ type: mongoose.Schema.Types.ObjectId })
  vehicle: Rote;

  @Prop()
  location: Location;

  @Prop()
  timestamp: Date;
}

export const PositionSchema = SchemaFactory.createForClass(Position);
PositionSchema.index({ vehicle: 1 });
