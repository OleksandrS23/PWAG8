import mongoose, { Document } from 'mongoose';
declare class Coordinate {
    coordinates: Array<[number, number]>;
}
declare class Polygon {
    type: string;
    coordinates: Array<Coordinate>;
}
export declare class Area extends Document {
    name: string;
    price: number;
    color: string;
    polygon: Polygon;
}
export declare const AreaSchema: mongoose.Schema<Area, mongoose.Model<Area, any, any, any, any>, {}, {}, any, {}, "type", Area>;
export {};
