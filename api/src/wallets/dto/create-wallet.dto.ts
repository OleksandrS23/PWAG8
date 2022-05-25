import { Transform } from 'class-transformer';
import { IsNotEmpty, Length, Matches, Max} from 'class-validator';
import mongoose, { Types } from 'mongoose';

export class CreateWalletDto {

    @Length(4, 150)
    name: string;
    
    @IsNotEmpty()
    @Transform(({ value }) => new mongoose.Types.ObjectId(value))
    user: mongoose.Types.ObjectId;

    @Length(0, 150)
    value: string;
}
