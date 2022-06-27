import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User, userType } from './schemas/user.schema';
import {
  getAuth,
  createUserWithEmailAndPassword,
  updatePassword,
} from 'firebase/auth';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<any> {
    //: Promise<User> {
    const auth = getAuth();
    const user = await createUserWithEmailAndPassword(
      auth,
      createUserDto.email,
      createUserDto.password,
    )
      .then(async (userCredential) => {
        // Signed in
        const user = userCredential.user;

        const token = await user.getIdToken();

        const createdUser = new this.userModel({
          ...createUserDto,
          date: new Date(createUserDto.date),
          userType: userType.Admin,
          myHash: user.uid,
        });
        // ...
        createdUser.save();

        return { token: token };
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        // ..
      });

    return user;
    //return { token: user.stsTokenManager.accessToken };
  }

  async findAll() {
    return this.userModel.find();
  }

  async findOne(id: string) {
    return this.userModel.findById(id);
  }

  //By Hash
  async findByHash(id: string) {
    return this.userModel.findOne({ myHash: id });
  }

  async findOneByEmail(email: string): Promise<User | undefined> {
    return this.userModel.findOne({ email: email });
  }

  //Update an User to Admin or User type.
  async update(
    id: string,
    updateUserDto: UpdateUserDto,
    req: any,
  ): Promise<User> {
    //Get the user which execute the request
    const u = await this.findByHash(req.user.userId);
    if (!u) {
      throw new NotFoundException(
        "The user which executes the request doesn't exists.",
      );
    }

    //Check if is an admin
    if (u.userType !== 'Admin') {
      throw new BadRequestException('The user is not an admin.');
    }

    //Validate if the user to update exists
    const userToUpdate = await this.userModel.findById(id);
    if (!userToUpdate) {
      throw new NotFoundException("The User to update doesn't exists");
    }

    updateUserDto.password = userToUpdate.password;
    updateUserDto.date = userToUpdate.date.toDateString();
    updateUserDto.name = userToUpdate.name;

    if (updateUserDto.userType === null) {
      updateUserDto.userType = userToUpdate.userType;
    }

    return this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true });
  }

  //Update my information
  async updateMyInfo(id: string, updateUserDto: UpdateUserDto) {
    //Validate if the user to update exists
    const userToUpdate = await this.findByHash(id);
    if (!userToUpdate) {
      throw new NotFoundException("The User to update doesn't exists");
    }

    if (updateUserDto.password != null) {
      const auth = getAuth();
      const user = auth.currentUser;
      const isSuccess = await updatePassword(user, updateUserDto.password)
        .then(() => {
          return true;
        })
        .catch((error) => {
          console.log(error);
          return false;
        });

      if (!isSuccess) {
        throw new BadRequestException(
          'Something was wrong when try to update the password.',
        );
      }

      return this.userModel.findByIdAndUpdate(userToUpdate._id, updateUserDto, {
        new: true,
      });
    }
  }

  async updateOne(filter: Object, updateUserDto) {
    await this.userModel.updateOne(filter, updateUserDto);
  }
  async remove(id: string) {
    return this.userModel.findByIdAndDelete(id);
  }
}
