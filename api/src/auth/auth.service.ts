import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { hash } from 'bcrypt';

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
        email: user.email,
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
        email: user.email,
      };
    }
    return null;
  }

  async login(user: any) {
    const payload = await this.validateUser(user.email, user.password);
    if (payload) {
      const [access_token, refresh_token] = await Promise.all([
        await this.jwtService.signAsync(
          {
            payload,
          },
          {
            expiresIn: 60 * 15,
          },
        ),
        await this.jwtService.signAsync(
          {
            payload,
          },
          {
            expiresIn: 60 * 60 * 24 * 7,
          },
        ),
      ]);

      const myHash = await hash(refresh_token, 10);
      console.log(myHash);

      await this.usersService.updateOne(
        { _id: payload.id },
        { $set: { myHash: myHash } },
      );

      return {
        access_token,
        refresh_token,
        user: payload,
      };
    } else
      return {
        error: true,
      };
  }

  async logout(email: string, token: string) {
    try {
      console.log(email, token);
      return this.usersService.updateOne(
        { email: email },
        { $set: { myHash: null } },
      );
    } catch (e) {
      return { error: true };
    }
  }
}
