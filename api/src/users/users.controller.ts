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
import {
  ApiBody,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { User } from './schemas/user.schema';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  //Create User
  @ApiCreatedResponse({
    description: 'Created',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiBody({
    type: CreateUserDto,
  })
  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  //Find All Users
  @ApiOkResponse({
    description: 'OK',
    type: User,
    isArray: true,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get()
  async findAll() {
    return this.usersService.findAll();
  }

  //Get a specific User
  @ApiOkResponse({
    description: 'OK',
    type: User,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the User',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get(':id')
  async findOne(
    @Param('id', ParseObjectIdPipe) id: string,
    @Request() { user },
  ) {
    const userResult = await this.usersService.findOne(id);
    return userResult;
  }

  //Update an User Type
  @ApiOkResponse({
    description: 'OK',
    type: User,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the User',
  })
  @ApiBody({
    type: UpdateUserDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Patch(':id')
  async update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateUserDto: UpdateUserDto,
    @Request() req,
  ) {
    return this.usersService.update(id, updateUserDto, req);
  }

  // Update User Profile
  @ApiOkResponse({
    description: 'OK',
    type: User,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the User',
  })
  @ApiBody({
    type: UpdateUserDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Patch()
  async updateProfile(
    @Body() updateUserDto: UpdateUserDto,
    @Request() { user },
  ) {
    return this.usersService.updateMyInfo(user.id, updateUserDto);
  }

  //Delete an User
  @ApiOkResponse({
    description: 'OK',
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the User',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Delete(':id')
  async remove(@Param('id', ParseObjectIdPipe) id: string) {
    return this.usersService.remove(id);
  }
}
