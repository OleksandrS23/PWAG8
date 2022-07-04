import mongoose, { Document } from 'mongoose';
import { User } from '../../users/schemas/user.schema';
export declare class Wallet extends Document {
    name: string;
    cardNumber: number;
    validDate: string;
    cvc: number;
    user: User;
    value: number;
    default: Boolean;
}
export declare const WalletSchema: mongoose.Schema<Wallet, mongoose.Model<Wallet, any, any, any, any>, {}, {}, any, {}, "type", Wallet>;
