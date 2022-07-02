import { UsersService } from '../users/users.service';
import { ResetPassword } from './dto/reset-password.dto';
export declare class AuthService {
    private usersService;
    constructor(usersService: UsersService);
    validateUser(email: string, pass: string): Promise<any>;
    getInfo(id: string): Promise<any>;
    login(user: any): Promise<{
        token: string;
    }>;
    resetPassword(emailBody: ResetPassword): Promise<boolean>;
    logout(userId: string): Promise<{
        error: boolean;
    }>;
}
