import mongoose, { Document } from 'mongoose';
import { Rote } from 'src/rotes/schema/rote.schema';
import { Location } from 'src/utils/location.schema';
export declare class Position extends Document {
    location: Array<Location>;
    timestamp: Date;
    rote: Rote;
}
export declare const PositionSchema: mongoose.Schema<Position, mongoose.Model<Position, any, any, any>, {}, {}>;
