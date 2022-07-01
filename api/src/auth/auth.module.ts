import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { AuthGuardJWT } from './auth-guard-jwt/auth-guard-jwt';

@Module({
  imports: [UsersModule, PassportModule.register({ defaultStrategy: 'firebase-jwt' })],
  providers: [AuthService, AuthGuardJWT],
  controllers: [AuthController],
  exports: [AuthService, PassportModule],
})
export class AuthModule {}
