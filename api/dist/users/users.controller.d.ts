import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): Promise<import("./schemas/user.schema").User>;
    findAll(): Promise<(import("./schemas/user.schema").User & {
        _id: any;
    })[]>;
    findOne(id: string, { user }: {
        user: any;
    }): Promise<import("./schemas/user.schema").User & {
        _id: any;
    }>;
    update(id: string, updateUserDto: UpdateUserDto, { user }: {
        user: any;
    }): Promise<import("./schemas/user.schema").User>;
    updateProfile(updateUserDto: UpdateUserDto, { user }: {
        user: any;
    }): Promise<import("./schemas/user.schema").User>;
    remove(id: string): Promise<import("./schemas/user.schema").User & {
        _id: any;
    }>;
}
