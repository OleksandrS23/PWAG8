import mongoose from 'mongoose';
declare class Location {
    type: string;
    coordinates: [number, number];
}
export declare class CreatePositionDto {
    location: Array<Location>;
    rote: mongoose.Types.ObjectId;
}
export {};
