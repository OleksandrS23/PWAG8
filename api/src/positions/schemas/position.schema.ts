import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';
import { Rote } from 'src/rotes/schema/rote.schema';
import { Location } from 'src/utils/location.schema';

@Schema({ timestamps: true })
export class Position extends Document {

  @Prop()
  location: Location;

  @Prop()
  timestamp: Date;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: Rote.name
  })
  tipo: Rote;

}

export const PositionSchema = SchemaFactory.createForClass(Position);
PositionSchema.index({ rote: 1 });
