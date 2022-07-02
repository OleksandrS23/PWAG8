import { AuthService } from './auth.service';
import { UserLoginDto } from './dto/user-login.dto';
import { ResetPassword } from './dto/reset-password.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(userLoginDto: UserLoginDto): Promise<{
        token: string;
    }>;
    resetPassword(emailBody: ResetPassword): Promise<boolean>;
    getProfile(req: any): Promise<any>;
    logout(req: any): Promise<{
        error: boolean;
    }>;
}
