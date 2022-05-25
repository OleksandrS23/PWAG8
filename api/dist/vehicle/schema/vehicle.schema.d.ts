/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/schemaoptions" />
import { Document } from 'mongoose';
import { Position } from 'src/positions/schemas/position.schema';
export declare class Vehicle extends Document {
    nQuadro: string;
    tipo: string;
    taxa: number;
    reservada: boolean;
    estado: string;
    tempoReservada: number;
    utilizadorReserva?: string;
    lastPosition?: Position;
}
export declare const VehicleSchema: import("mongoose").Schema<Vehicle, import("mongoose").Model<Vehicle, any, any, any>, {}, {}>;
