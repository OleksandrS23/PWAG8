import mongoose, { Document } from 'mongoose';
import { Location } from 'src/utils/location.schema';
import { User } from 'src/users/schemas/user.schema';
import { VehicleType } from 'src/vehicleType/schema/vehicleType.schema';
export declare class Vehicle extends Document {
    nQuadro: string;
    tipo: VehicleType;
    taxa: number;
    reservada: boolean;
    estado: string;
    tempoReservada: number;
    utilizadorReserva: User;
    lastPosition?: Location;
}
export declare const VehicleSchema: mongoose.Schema<Vehicle, mongoose.Model<Vehicle, any, any, any>, {}, {}>;
