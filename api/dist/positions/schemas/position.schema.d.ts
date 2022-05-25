import mongoose, { Document } from 'mongoose';
import { Rote } from 'src/rotes/schema/rote.schema';
import { Location } from 'src/utils/location.schema';
export declare class Position extends Document {
    location: Location;
    timestamp: Date;
    tipo: Rote;
}
export declare const PositionSchema: mongoose.Schema<Position, mongoose.Model<Position, any, any, any>, {}, {}>;
