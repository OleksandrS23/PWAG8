import {
  Controller,
  Request,
  Post,
  UseGuards,
  Get,
  Body,
  Query,
  HttpCode,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserLoginDto } from './dto/user-login.dto';
import { AuthGuard } from '@nestjs/passport';
import { ResetPassword } from './dto/reset-password.dto';

@Controller()
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('auth/login')
  async login(@Body() userLoginDto: UserLoginDto) {
    return this.authService.login(userLoginDto);
  }

  @Post('auth/resetPassword')
  @HttpCode(200)
  async resetPassword(@Body() emailBody: ResetPassword) {
    return this.authService.resetPassword(emailBody);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Get('auth')
  getProfile(@Request() req) {
    return this.authService.getInfo(req.user.userId);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Post('auth/logout')
  async logout(@Request() req) {
    return this.authService.logout(
      //req.body?.email,
      //req.headers.authorization.replace('Bearer', ''),
      req.user.userId,
    );
  }
}
