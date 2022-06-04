import mongoose from 'mongoose';
import { Location } from 'src/utils/location.schema';
export declare class UpdateVehiclesDto {
    reservada: boolean;
    estado: string;
    tempoReservada: number;
    utilizadorReserva: mongoose.Types.ObjectId;
    lastPosition: Location;
    tipo: mongoose.Types.ObjectId;
}
