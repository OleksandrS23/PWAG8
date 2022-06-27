import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User, userType } from './schemas/user.schema';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';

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

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    return this.userModel.findByIdAndUpdate(id, updateUserDto);
  }

  async updateOne(filter: Object, updateUserDto) {
    await this.userModel.updateOne(filter, updateUserDto);
  }
  async remove(id: string) {
    return this.userModel.findByIdAndDelete(id);
  }
}
