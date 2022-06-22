import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
  Query,
  UseGuards,
  Request,
  MethodNotAllowedException,
} from '@nestjs/common';
import { WalletsService } from './wallets.service';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { UpdateWalletDto } from './dto/update-wallet.dto';
import { ParseObjectIdPipe } from '../utils/parse-object-id.pipe';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { AuthGuard } from '@nestjs/passport';

@Controller('wallets')
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createWalletDto: CreateWalletDto) {
    return this.walletsService.create(createWalletDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  async findAll(@Request() req) {
    if (req.user.admin) {
      return this.walletsService.findAll();
    } else {
      const wallet = await this.walletsService.findByUser(req.user.id);
      if (!wallet) throw new NotFoundException();
      return wallet;
    }
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('user/:id')
  async findOneByUser(@Param('id', ParseObjectIdPipe) id: string) {
    const wallet = await this.walletsService.findByUser(id);
    if (!wallet) throw new NotFoundException();
    return wallet;
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  async findOne(@Param('id', ParseObjectIdPipe) id: string) {
    const wallet = await this.walletsService.findOne(id);
    if (!wallet) throw new NotFoundException();
    return wallet;
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateWalletDto: UpdateWalletDto,
    @Query('balance') balance: boolean,
  ) {
    if (balance) {
      return this.walletsService.addBalance(id, updateWalletDto);
    }
    return this.walletsService.update(id, updateWalletDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string, @Request() { user }) {
    if (!user.admin) throw new MethodNotAllowedException();
    else {
      return this.walletsService.remove(id);
    }
  }
}
