import mongoose from 'mongoose';
import { Position } from 'src/positions/schemas/position.schema';
export declare class UpdateVehiclesDto {
    taxa: number;
    reservada: boolean;
    estado: string;
    tempoReservada: number;
    utilizadorReserva: mongoose.Types.ObjectId;
    lastPosition: Position;
    tipo: mongoose.Types.ObjectId;
}
