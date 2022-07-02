import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class VehicleType extends Document {
  @ApiProperty({
    description: 'Vehicle Type Name',
    type: String,
    default: 'Bicicleta Simples',
  })
  @Prop()
  nome: string;

  @ApiProperty({
    description: 'Vehicle Type Description',
    type: String,
    default: 'Bicicleta de 1 passageiro',
  })
  @Prop()
  descricao: string;

  @ApiProperty({
    description: 'Vehicle Type Cost',
    type: Number,
    default: 0.5,
  })
  @Prop()
  valor: number;
}

export const VehicleTypeSchema = SchemaFactory.createForClass(VehicleType);
VehicleTypeSchema.index({ 'lastPosition.location': '2dsphere' });
