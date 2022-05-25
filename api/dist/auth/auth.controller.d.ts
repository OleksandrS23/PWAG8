import { AuthService } from './auth.service';
import { UserLoginDto } from './dto/user-login.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(userLoginDto: UserLoginDto): Promise<{
        access_token: string;
        error?: undefined;
    } | {
        error: boolean;
        access_token?: undefined;
    }>;
    getProfile(req: any): any;
}
