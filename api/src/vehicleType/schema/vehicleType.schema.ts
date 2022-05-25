import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class VehicleType extends Document {
  @Prop()
  nome: string;

  @Prop()
  descricao: string;
  
  @Prop()
  valor: number;
}

export const VehicleTypeSchema = SchemaFactory.createForClass(VehicleType);
VehicleTypeSchema.index({ 'lastPosition.location': '2dsphere' });
