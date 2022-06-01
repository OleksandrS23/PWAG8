import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findOneByEmail(email);
    if (user && user.password === pass) {
      return {
        id: user._id,
        admin: user.userType === 'Admin',
        name: user.name,
        email: user.email
      };
    }
    return null;
  }

  async getInfo(id: string): Promise<any> {
    const user = await this.usersService.findOne(id);
    if (user) {
      return {
        id: user._id,
        admin: user.userType === 'Admin',
        name: user.name,
        email: user.email
      };
    }
    return null;
  }

  async login(user: any) {
    const payload = await this.validateUser(user.email, user.password);
    if (payload)
      return {
        access_token: this.jwtService.sign(payload),
        user: payload
      };
    else
      return {
        error: true,
      };
  }
}
