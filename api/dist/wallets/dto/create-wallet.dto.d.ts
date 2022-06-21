import mongoose from 'mongoose';
export declare class CreateWalletDto {
    name: string;
    cardNumber: number;
    validDate: string;
    cvc: number;
    user: mongoose.Types.ObjectId;
    value: string;
}
