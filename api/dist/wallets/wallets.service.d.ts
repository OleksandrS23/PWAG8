/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/inferschematype" />
import { Model } from 'mongoose';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { UpdateWalletDto } from './dto/update-wallet.dto';
import { Wallet } from './schemas/wallet.schema';
import { UsersService } from '../users/users.service';
export declare class WalletsService {
    private walletModel;
    private readonly userService;
    constructor(walletModel: Model<Wallet>, userService: UsersService);
    create(createWalletDto: CreateWalletDto, req: any): Promise<Wallet>;
    findAll(): Promise<(Wallet & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    findOne(id: string): Promise<Wallet & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    findOwn(user: any): Promise<(Wallet & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    findByUser(id: string, req: any): Promise<(Wallet & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    update(id: string, updateWalletDto: UpdateWalletDto, req: any): Promise<Wallet>;
    addBalance(id: string, updateWalletDto: UpdateWalletDto, req: any): Promise<Wallet>;
    remove(id: string, user: any): Promise<Wallet & {
        _id: import("mongoose").Types.ObjectId;
    }>;
}
