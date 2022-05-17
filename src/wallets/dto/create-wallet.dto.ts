import { Length, Matches, Max} from 'class-validator';
import { Types } from 'mongoose';

export class CreateWalletDto {

    @Length(4, 150)
    name: string;
    
    user: string;

    @Length(6, 150)
    value: string;
}
