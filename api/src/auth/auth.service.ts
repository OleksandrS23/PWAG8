import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { hash } from 'bcrypt';
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';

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

  async getInfo(id: string): Promise<any> {
    const user = await this.usersService.findByHash(id);
    if (user) {
      return {
        _id: user._id,
        admin: user.userType === 'Admin',
        name: user.name,
        email: user.email,
        date: user.date,
      };
    }
    return null;
  }

  async login(user: any) {
    const auth = getAuth();
    const userLogin = await signInWithEmailAndPassword(
      auth,
      user.email,
      user.password,
    )
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        return user;
        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        throw new console.log(
          'Error Code: ' + error.code,
          'Error Message: ' + error.message,
        );
      });

    return userLogin;
  }

  async logout(userId: string) {
    //email: string, token: string~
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
