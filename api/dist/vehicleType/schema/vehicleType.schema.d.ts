/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/schemaoptions" />
import { Document } from 'mongoose';
export declare class VehicleType extends Document {
    nome: string;
    descricao: string;
    valor: number;
}
export declare const VehicleTypeSchema: import("mongoose").Schema<VehicleType, import("mongoose").Model<VehicleType, any, any, any>, {}, {}>;
