import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-firebase-jwt';
import { getAuth } from 'firebase-admin/auth';

@Injectable()
export class AuthGuardJWT extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.secret_key,
    });
  }

  validate(token) {
    const auth = getAuth();
    return auth
      .verifyIdToken(token)
      .then((decodedToken) => {
        return {
          email: decodedToken.email,
          id: decodedToken.user_id,
        };
      })
      .catch((err) => {
        throw new UnauthorizedException();
      });
  }
}
