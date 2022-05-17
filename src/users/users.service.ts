import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';
import { CreateUserDto,UserLoginDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User,userType } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  async create(createUserDto: CreateUserDto):Promise<User> {
    const createdUser = new this.userModel({...createUserDto, date: new Date(),userType:userType.Admin});
    return createdUser.save();
  }

  async login(userLogin: UserLoginDto){
    return this.userModel.findOne({"email":userLogin.email,"password":userLogin.password})
  }

  async findAll() {
    return this.userModel.find();
  }

  async findOne(id: string) {
    return this.userModel.findById(id);
  }

  async update(id: string, updateUserDto: UpdateUserDto):Promise<User>  {
    return this.userModel.findByIdAndUpdate(id,updateUserDto);
  }

  async remove(id: string) {
    return this.userModel.findByIdAndDelete(id);
  }
}
