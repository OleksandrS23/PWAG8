import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-firebase-jwt';
import { auth } from 'firebase-admin';

@Injectable()
export class AuthGuardJWT extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.secret_key,
    });
  }

  validate(token) {
    return auth()
      .verifyIdToken(token, true)
      .catch((err) => {
        throw new UnauthorizedException();
      });
  }
}
