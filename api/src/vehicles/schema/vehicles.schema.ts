import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { Location } from 'src/utils/location.schema';
import { User } from 'src/users/schemas/user.schema';
import { VehicleType } from 'src/vehicleType/schema/vehicleType.schema';

@Schema({ timestamps: true })
export class Vehicle extends Document {
  @Prop()
  nQuadro: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: VehicleType.name,
  })
  tipo: VehicleType;

  @Prop()
  reservada: boolean;

  @Prop()
  estado: string = 'Disponível';

  @Prop()
  tempoReservada: number;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: User.name,
  })
  utilizadorReserva: User;

  @Prop({
    type: Location,
  })
  lastPosition?: Location;
}

export const VehicleSchema = SchemaFactory.createForClass(Vehicle);
VehicleSchema.index({ lastPosition: '2dsphere' });
