import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException, Query } from '@nestjs/common';
import { WalletsService } from './wallets.service';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { UpdateWalletDto } from './dto/update-wallet.dto';
import { ParseObjectIdPipe } from '../utils/parse-object-id.pipe';

@Controller('wallets')
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) {}

  @Post()
  create(@Body() createWalletDto: CreateWalletDto) {
    return this.walletsService.create(createWalletDto);
  }

  @Get()
  findAll() {
    return this.walletsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id',ParseObjectIdPipe) id: string) {
    const wallet = await this.walletsService.findOne(id);
    if(!wallet) throw new NotFoundException();
    return wallet;
  }

  @Get()
  async findOneByUser(@Query('id',ParseObjectIdPipe) id: string) {
    const wallet = await this.walletsService.findOneByUser(id);
    if(!wallet) throw new NotFoundException();
    return wallet;
  }

  @Patch(':id')
  update(@Param('id',ParseObjectIdPipe) id: string, @Body() updateWalletDto: UpdateWalletDto) {
    return this.walletsService.update(id, updateWalletDto);
  }

  @Delete(':id')
  remove(@Param('id',ParseObjectIdPipe) id: string) {
    return this.walletsService.remove(id);
  }
}
