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

@Controller('wallets')
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createWalletDto: CreateWalletDto) {
    return this.walletsService.create(createWalletDto);
  }

  @UseGuards(JwtAuthGuard)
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

  @UseGuards(JwtAuthGuard)
  @Get('user/:id')
  async findOneByUser(@Param('id', ParseObjectIdPipe) id: string) {
    const wallet = await this.walletsService.findByUser(id);
    if (!wallet) throw new NotFoundException();
    return wallet;
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async findOne(@Param('id', ParseObjectIdPipe) id: string) {
    const wallet = await this.walletsService.findOne(id);
    if (!wallet) throw new NotFoundException();
    return wallet;
  }

  @UseGuards(JwtAuthGuard)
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

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string, @Request() { user }) {
    if (!user.admin) throw new MethodNotAllowedException();
    else {
      return this.walletsService.remove(id);
    }
  }
}
