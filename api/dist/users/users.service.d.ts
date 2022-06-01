import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './schemas/user.schema';
export declare class UsersService {
    private userModel;
    constructor(userModel: Model<User>);
    create(createUserDto: CreateUserDto): Promise<User>;
    findAll(): Promise<(User & {
        _id: any;
    })[]>;
    findOne(id: string): Promise<User & {
        _id: any;
    }>;
    findOneByEmail(email: string): Promise<User | undefined>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<User>;
    updateOne(filter: Object, updateUserDto: any): Promise<void>;
    remove(id: string): Promise<User & {
        _id: any;
    }>;
}
