import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Area extends Document {
  @Prop()
  name: string;

  @Prop()
  price: string;

  @Prop()
  polygon: string;
}

export const AreaSchema = SchemaFactory.createForClass(Area);
