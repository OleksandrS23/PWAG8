import { AuthService } from './auth.service';
import { UserLoginDto } from './dto/user-login.dto';
import { TokenDto } from './dto/token.dto';
import { ResetPassword } from './dto/reset-password.dto';
import { GetInfoDto } from './dto/getinfo.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(userLoginDto: UserLoginDto): Promise<TokenDto>;
    resetPassword(emailBody: ResetPassword): Promise<boolean>;
    getProfile(req: any): Promise<GetInfoDto>;
    logout(req: any): Promise<{
        error: boolean;
    }>;
}
