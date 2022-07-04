import { UsersService } from '../users/users.service';
import { ResetPassword } from './dto/reset-password.dto';
import { TokenDto } from './dto/token.dto';
import { GetInfoDto } from './dto/getinfo.dto';
export declare class AuthService {
    private usersService;
    constructor(usersService: UsersService);
    validateUser(email: string, pass: string): Promise<any>;
    getInfo(id: string): Promise<GetInfoDto>;
    login(user: any): Promise<TokenDto>;
    resetPassword(emailBody: ResetPassword): Promise<boolean>;
    logout(): Promise<{
        error: boolean;
    }>;
}
