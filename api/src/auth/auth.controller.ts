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
import { TokenDto } from './dto/token.dto';
import { AuthGuard } from '@nestjs/passport';
import { ResetPassword } from './dto/reset-password.dto';
import {
  ApiTags,
  ApiInternalServerErrorResponse,
  ApiBody,
  ApiOkResponse,
} from '@nestjs/swagger';
import { GetInfoDto } from './dto/getinfo.dto';

@ApiTags('auth')
@Controller()
export class AuthController {
  constructor(private authService: AuthService) {}

  // Login in the APP
  @ApiOkResponse({
    description: 'OK',
    type: TokenDto,
    isArray: false,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiBody({
    type: UserLoginDto,
  })
  @Post('auth/login')
  async login(@Body() userLoginDto: UserLoginDto): Promise<TokenDto> {
    return this.authService.login(userLoginDto);
  }

  // Reset Password of the User
  @ApiOkResponse({
    description: 'OK',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiBody({
    type: ResetPassword,
  })
  @Post('auth/resetPassword')
  @HttpCode(200)
  async resetPassword(@Body() emailBody: ResetPassword) {
    return this.authService.resetPassword(emailBody);
  }

  // Get user info
  @ApiOkResponse({
    description: 'OK',
    type: GetInfoDto,
    isArray: false,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get('auth')
  getProfile(@Request() req): Promise<GetInfoDto> {
    return this.authService.getInfo(req.user.id);
  }

  // Logout User
  @ApiOkResponse({
    description: 'OK',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Post('auth/logout')
  async logout(@Request() req) {
    return this.authService.logout();
  }
}
