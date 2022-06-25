import {
  Controller,
  Request,
  Post,
  UseGuards,
  Get,
  Body,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserLoginDto } from './dto/user-login.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller()
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('auth/login')
  async login(@Body() userLoginDto: UserLoginDto) {
    return this.authService.login(userLoginDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('auth')
  getProfile(@Request() req) {
    return this.authService.getInfo(req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('auth/logout')
  async logout(@Request() req) {
    return this.authService.logout(
      //req.body?.email,
      //req.headers.authorization.replace('Bearer', ''),
      req.user.userId,
    );
  }
}
