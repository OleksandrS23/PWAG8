import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { ResetPassword } from './dto/reset-password.dto';
import { TokenDto } from './dto/token.dto';
import { GetInfoDto } from './dto/getinfo.dto';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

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

  async getInfo(id: string): Promise<GetInfoDto> {
    const user = await this.usersService.findByHash(id);
    if (user) {
      const info = new GetInfoDto();
      info._id = user._id;
      info.admin = user.userType === 'Admin';
      info.name = user.name;
      info.email = user.email;
      info.date = user.date;

      return info;
    }
    return null;
  }

  async login(user: any): Promise<TokenDto> {
    const auth = getAuth();
    const userLogin = await signInWithEmailAndPassword(
      auth,
      user.email,
      user.password,
    )
      .then(async (userCredential) => {
        // Signed in
        const user = userCredential.user;
        const token = await user.getIdToken();
        return { token: token };
      })
      .catch((error) => {
        throw new BadRequestException({
          'Error Code': error.code,
          'Error Message': error.message,
        });
      });

    const token = new TokenDto();
    token.token = userLogin.token;

    return token;
  }

  //Reset Password
  async resetPassword(emailBody: ResetPassword) {
    const auth = getAuth();
    return await sendPasswordResetEmail(auth, emailBody.email)
      .then((userInfo) => {
        return true;
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        throw new BadRequestException({
          'Error Code': error.code,
          'Error Message': error.message,
        });
      });
  }

  async logout() {
    try {
      const auth = getAuth();
      await signOut(auth)
        .then(() => {
          console.log('Auth: ', auth);
        })
        .catch((error) => {
          console.log(error);
        });
    } catch (e) {
      return { error: true };
    }
  }
}
