import mongoose from 'mongoose';
export declare class CreateWalletDto {
    name: string;
    user: mongoose.Types.ObjectId;
    value: string;
}
