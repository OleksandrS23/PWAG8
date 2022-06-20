import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';

class Coordinate {
  @Prop()
  coordinates: Array<[number, number]>;
}

class Polygon {
  @Prop({ enum: ['Polygon'] })
  type: string;

  @Prop()
  coordinates: Array<Coordinate>;
}

@Schema({ timestamps: true })
export class Area extends Document {
  @Prop()
  name: string;

  @Prop()
  price: number;

  @Prop()
  color: string;

  @Prop()
  polygon: Polygon;
}

export const AreaSchema = SchemaFactory.createForClass(Area);
