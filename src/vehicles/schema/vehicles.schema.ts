import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Mongoose, Types } from 'mongoose';
import { VehicleType } from 'src/vehicleType/schema/vehicleType.schema';
import { Position } from 'src/positions/schemas/position.schema';
import { User, userType } from 'src/users/schemas/user.schema';

@Schema({ timestamps: true })
export class Vehicle extends Document {
  @Prop()
  nQuadro: string;

  @Prop({
    type: Types.ObjectId,
    ref: Vehicle.name
  })
  tipo: string;

  @Prop()
  taxa: number;

  @Prop()
  reservada: boolean;

  @Prop()
  estado: string;

  @Prop()
  tempoReservada: number;

  @Prop({
    type: Types.ObjectId,
    ref: User.name
  })
  utilizadorReserva?: string;

  @Prop()
  lastPosition?: Position;
}

export const VehicleSchema = SchemaFactory.createForClass(Vehicle);
VehicleSchema.index({ 'lastPosition.location': '2dsphere' });
