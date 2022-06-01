import { AuthService } from './auth.service';
import { UserLoginDto } from './dto/user-login.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(userLoginDto: UserLoginDto): Promise<{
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
    getProfile(req: any): Promise<any>;
    logout(req: any): Promise<void | {
        error: boolean;
    }>;
}
