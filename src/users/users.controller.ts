import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto, UserLoginDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ParseObjectIdPipe } from '../utils/parse-object-id.pipe';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  async findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id',ParseObjectIdPipe) id: string) {
    const user = await this.usersService.findOne(id);
    if(!user) throw new NotFoundException();

    return user;
  }

  @Post('login')
  async login(@Body() userLogin: UserLoginDto) {
    const user = await this.usersService.login(userLogin);
    if(!user) throw new NotFoundException();
    return user;
  }

  @Patch(':id')
  async update(@Param('id',ParseObjectIdPipe) id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  async remove(@Param('id',ParseObjectIdPipe) id: string) {
    return this.usersService.remove(id);
  }
}
