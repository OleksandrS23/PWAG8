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
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './schemas/user.schema';
export declare class UsersService {
    private userModel;
    constructor(userModel: Model<User>);
    create(createUserDto: CreateUserDto): Promise<any>;
    findAll(): Promise<(User & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    findOne(id: string): Promise<User & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    findByHash(id: string): Promise<User & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    findOneByEmail(email: string): Promise<User | undefined>;
    update(id: string, updateUserDto: UpdateUserDto, req: any): Promise<User>;
    updateMyInfo(id: string, updateUserDto: UpdateUserDto): Promise<User & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    updateOne(filter: Object, updateUserDto: any): Promise<void>;
    remove(id: string): Promise<User & {
        _id: import("mongoose").Types.ObjectId;
    }>;
}
