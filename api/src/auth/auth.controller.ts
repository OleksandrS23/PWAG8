import {
  Controller,
  Request,
  Post,
  UseGuards,
  Get,
  Body,
  HttpCode,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserLoginDto } from './dto/user-login.dto';
import { AuthGuard } from '@nestjs/passport';
import { ResetPassword } from './dto/reset-password.dto';
import {
  ApiTags,
  ApiInternalServerErrorResponse,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('auth')
@Controller()
export class AuthController {
  constructor(private authService: AuthService) {}

  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiBody({
    type: UserLoginDto,
  })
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
    return this.authService.getInfo(req.user.id);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Post('auth/logout')
  async logout(@Request() req) {
    return this.authService.logout(req.user.id);
  }
}
