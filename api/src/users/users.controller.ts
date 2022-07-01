import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Request,
  Delete,
  NotFoundException,
  UseGuards,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ParseObjectIdPipe } from '../utils/parse-object-id.pipe';
import { AuthGuard } from '@nestjs/passport';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  //@UseGuards(AuthGuard('firebase-jwt'))
  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Get()
  async findAll() {
    return this.usersService.findAll();
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Get(':id')
  async findOne(
    @Param('id', ParseObjectIdPipe) id: string,
    @Request() { user },
  ) {
    /*
    if (!user.admin) throw new UnauthorizedException();
    const userResult = await this.usersService.findOne(id);
    if (!userResult) throw new NotFoundException();
    return userResult;
    */
    const userResult = await this.usersService.findOne(id);
    return userResult;
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Patch(':id')
  async update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateUserDto: UpdateUserDto,
    @Request() req,
  ) {
    return this.usersService.update(id, updateUserDto, req);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Patch()
  async updateProfile(
    @Body() updateUserDto: UpdateUserDto,
    @Request() { user },
  ) {
    return this.usersService.updateMyInfo(user.userId, updateUserDto);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Delete(':id')
  async remove(@Param('id', ParseObjectIdPipe) id: string) {
    return this.usersService.remove(id);
  }
}
