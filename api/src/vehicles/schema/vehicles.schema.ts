import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { Location } from '../../utils/location.schema';
import { User } from '../../users/schemas/user.schema';
import { VehicleType } from '../../vehicleType/schema/vehicleType.schema';
import { ApiProperty } from '@nestjs/swagger';

@Schema({ timestamps: true })
export class Vehicle extends Document {
  @ApiProperty({
    description: 'Visual Identifier of the Vehicle',
    type: String,
    default: 'ADF-12312',
  })
  @Prop()
  nQuadro: string;

  @ApiProperty({
    description: 'Vehicle Type Identifier',
    type: VehicleType,
  })
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: VehicleType.name,
  })
  tipo: VehicleType;

  @ApiProperty({
    description: 'Reserved State of the Vehicle',
    type: Boolean,
    default: false,
  })
  @Prop()
  reservada: boolean;

  @ApiProperty({
    description: 'State of the Vehicle',
    type: String,
    default: 'Disponível',
  })
  @Prop()
  estado: string = 'Disponível';

  @ApiProperty({
    description: 'Reserved Time of the Vehicle',
    type: String,
    default: '18-19-2022',
  })
  @Prop()
  tempoReservada: number;

  @ApiProperty({
    description: 'Unique identifier of the User which reserves the Vehicle',
    type: User,
  })
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: User.name,
  })
  utilizadorReserva: User;

  @ApiProperty({
    description: 'Last Position of the Vehicle',
    type: Location,
  })
  @Prop({
    type: Location,
  })
  lastPosition?: Location;
}

export const VehicleSchema = SchemaFactory.createForClass(Vehicle);
VehicleSchema.index({ lastPosition: '2dsphere' });
