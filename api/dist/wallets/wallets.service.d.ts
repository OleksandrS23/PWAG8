import { Model } from 'mongoose';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { UpdateWalletDto } from './dto/update-wallet.dto';
import { Wallet } from './schemas/wallet.schema';
import { UsersService } from 'src/users/users.service';
export declare class WalletsService {
    private walletModel;
    private readonly userService;
    constructor(walletModel: Model<Wallet>, userService: UsersService);
    create(createWalletDto: CreateWalletDto, req: any): Promise<Wallet>;
    findAll(): Promise<(Wallet & {
        _id: any;
    })[]>;
    findOne(id: string): Promise<Wallet & {
        _id: any;
    }>;
    findByUser(id: string, req: any): Promise<(Wallet & {
        _id: any;
    })[]>;
    update(id: string, updateWalletDto: UpdateWalletDto, req: any): Promise<Wallet>;
    addBalance(id: string, updateWalletDto: UpdateWalletDto, req: any): Promise<Wallet>;
    remove(id: string, user: any): Promise<Wallet & {
        _id: any;
    }>;
}
