import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class AuthGuardJWT extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secrectOrKey: process.env.private_key,
    });
  }

  async validate(payload) {
    console.log(payload);
    const user = {
      userId: payload.user_id,
      email: payload.email,
    };

    return user;
  }
}
