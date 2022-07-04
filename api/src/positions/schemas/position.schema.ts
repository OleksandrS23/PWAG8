import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import mongoose, { Document, Types } from 'mongoose';
import { Rote } from '../../rotes/schema/rote.schema';
import { Location } from '../../utils/location.schema';

@Schema({ timestamps: true })
export class Position extends Document {
  @ApiProperty({
    description: 'Array of Locations',
    type: Location,
    isArray: true,
  })
  @Prop()
  location: Array<Location>;

  @ApiProperty({
    description: 'Date of Locations inserted',
  })
  @Prop({
    default: new Date(),
  })
  timestamp: Date;

  @ApiProperty({
    description: 'Unique identifier of the Route',
    type: String,
  })
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: Rote.name,
  })
  rote: Rote;
}

export const PositionSchema = SchemaFactory.createForClass(Position);
PositionSchema.index({ rote: 1 });
