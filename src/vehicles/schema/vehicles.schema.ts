import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Type } from 'class-transformer';
import mongoose, { Document } from 'mongoose';
import { Position } from 'src/positions/schemas/position.schema';
import { User } from 'src/users/schemas/user.schema';
import { VehicleType } from 'src/vehicleType/schema/vehicleType.schema';

@Schema({ timestamps: true })
export class Vehicle extends Document {
  @Prop()
  nQuadro: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: VehicleType.name
  })
  tipo: VehicleType;

  @Prop()
  taxa: number;

  @Prop()
  reservada: boolean;

  @Prop()
  estado: string;

  @Prop()
  tempoReservada: number;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: User.name
  })
  utilizadorReserva: User;

  @Prop()
  lastPosition?: Position;
}

export const VehicleSchema = SchemaFactory.createForClass(Vehicle);
VehicleSchema.index({ 'lastPosition.location': '2dsphere' });
