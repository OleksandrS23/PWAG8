import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    validateUser(email: string, pass: string): Promise<any>;
    getInfo(id: string): Promise<any>;
    login(user: any): Promise<{
        access_token: string;
        refresh_token: string;
        user: any;
        error?: undefined;
    } | {
        error: boolean;
        access_token?: undefined;
        refresh_token?: undefined;
        user?: undefined;
    }>;
    logout(email: string, token: string): Promise<void | {
        error: boolean;
    }>;
}
