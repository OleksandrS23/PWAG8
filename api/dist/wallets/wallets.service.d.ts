/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/schemaoptions" />
import { Model } from 'mongoose';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { UpdateWalletDto } from './dto/update-wallet.dto';
import { Wallet } from './schemas/wallet.schema';
export declare class WalletsService {
    private walletModel;
    constructor(walletModel: Model<Wallet>);
    create(createWalletDto: CreateWalletDto): Promise<Wallet>;
    findAll(): Promise<(Wallet & {
        _id: any;
    })[]>;
    findOne(id: string): Promise<Wallet & {
        _id: any;
    }>;
    findByUser(id: string): Promise<(Wallet & {
        _id: any;
    })[]>;
    update(id: string, updateWalletDto: UpdateWalletDto): Promise<Wallet>;
    addBalance(id: string, updateWalletDto: UpdateWalletDto): Promise<Wallet>;
    remove(id: string): import("mongoose").Query<Wallet & {
        _id: any;
    }, Wallet & {
        _id: any;
    }, {}, Wallet>;
}
