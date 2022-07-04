import mongoose, { Document } from 'mongoose';
import { User } from '../../users/schemas/user.schema';
import { Vehicle } from '../../vehicles/schema/vehicles.schema';
export declare class Rote extends Document {
    year: number;
    month: number;
    day: number;
    cost: number;
    distance: number;
    duration: number;
    finish_flag: boolean;
    finalDateRote: Date;
    initialDateRote: Date;
    user: User;
    vehicle: Vehicle;
}
export declare const RoteSchema: mongoose.Schema<Rote, mongoose.Model<Rote, any, any, any, any>, {}, {}, any, {}, "type", Rote>;
