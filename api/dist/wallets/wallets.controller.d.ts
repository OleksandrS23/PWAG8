import { WalletsService } from './wallets.service';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { UpdateWalletDto } from './dto/update-wallet.dto';
export declare class WalletsController {
    private readonly walletsService;
    constructor(walletsService: WalletsService);
    create(createWalletDto: CreateWalletDto, req: any): Promise<import("./schemas/wallet.schema").Wallet>;
    findOneByUser(id: string, req: any): Promise<(import("./schemas/wallet.schema").Wallet & {
        _id: any;
    })[]>;
    findOne(id: string): Promise<import("./schemas/wallet.schema").Wallet & {
        _id: any;
    }>;
    update(id: string, updateWalletDto: UpdateWalletDto, balance: boolean, req: any): Promise<import("./schemas/wallet.schema").Wallet>;
    remove(id: string, { user }: {
        user: any;
    }): Promise<import("./schemas/wallet.schema").Wallet & {
        _id: any;
    }>;
}
