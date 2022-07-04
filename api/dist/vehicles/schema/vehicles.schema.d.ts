import mongoose, { Document } from 'mongoose';
import { Location } from '../../utils/location.schema';
import { User } from '../../users/schemas/user.schema';
import { VehicleType } from '../../vehicleType/schema/vehicleType.schema';
export declare class Vehicle extends Document {
    nQuadro: string;
    tipo: VehicleType;
    reservada: boolean;
    estado: string;
    tempoReservada: number;
    utilizadorReserva: User;
    lastPosition?: Location;
}
export declare const VehicleSchema: mongoose.Schema<Vehicle, mongoose.Model<Vehicle, any, any, any, any>, {}, {}, any, {}, "type", Vehicle>;
