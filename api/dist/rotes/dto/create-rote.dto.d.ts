import mongoose from 'mongoose';
export declare class CreateRoteDto {
    year: number;
    month: number;
    day: number;
    cost: number;
    distance: number;
    duration: number;
    finish_flag: boolean;
    user: mongoose.Types.ObjectId;
    vehicle: mongoose.Types.ObjectId;
}
