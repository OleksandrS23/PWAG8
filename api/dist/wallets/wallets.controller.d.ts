/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose" />
import { WalletsService } from './wallets.service';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { UpdateWalletDto } from './dto/update-wallet.dto';
export declare class WalletsController {
    private readonly walletsService;
    constructor(walletsService: WalletsService);
    create(createWalletDto: CreateWalletDto): Promise<import("./schemas/wallet.schema").Wallet>;
    findAll(req: any): Promise<(import("./schemas/wallet.schema").Wallet & {
        _id: any;
    })[]>;
    findOneByUser(id: string): Promise<(import("./schemas/wallet.schema").Wallet & {
        _id: any;
    })[]>;
    findOne(id: string): Promise<import("./schemas/wallet.schema").Wallet & {
        _id: any;
    }>;
    update(id: string, updateWalletDto: UpdateWalletDto, balance: boolean): Promise<import("./schemas/wallet.schema").Wallet>;
    remove(id: string, { user }: {
        user: any;
    }): import("mongoose").Query<import("./schemas/wallet.schema").Wallet & {
        _id: any;
    }, import("./schemas/wallet.schema").Wallet & {
        _id: any;
    }, {}, import("./schemas/wallet.schema").Wallet>;
}
