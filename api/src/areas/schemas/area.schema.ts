import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import mongoose, { Document, Types } from 'mongoose';

class Coordinate {
  @ApiProperty({
    description: 'Coordinates of the Polygon',
    default: [[1, 2]],
  })
  @Prop()
  coordinates: Array<[number, number]>;
}

class Polygon {
  @ApiProperty({
    description: 'Coordinate Type',
    default: 'Polygon',
  })
  @Prop({ enum: ['Polygon'] })
  type: string;

  @ApiProperty({
    description: 'Coordinates of the Polygon',
    default: [[1, 2]],
  })
  @Prop()
  coordinates: Array<Coordinate>;
}

@Schema({ timestamps: true })
export class Area extends Document {
  @ApiProperty({
    description: 'Area Name',
    default: 'Area Test',
  })
  @Prop()
  name: string;

  @ApiProperty({
    description: 'Area price',
    default: 0.05,
  })
  @Prop()
  price: number;

  @ApiProperty({
    description: 'Color of the Polygon',
    default: '#FFFFFF',
  })
  @Prop()
  color: string;

  @ApiProperty({
    description: 'Polygon Information',
    default: Polygon,
  })
  @Prop()
  polygon: Polygon;
}

export const AreaSchema = SchemaFactory.createForClass(Area);
