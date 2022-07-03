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
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { Wallet } from './schemas/wallet.schema';

@ApiTags('wallets')
@Controller('wallets')
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) {}

  //Create an Wallet
  @ApiCreatedResponse({
    description: 'Created',
    type: Wallet,
    isArray: false,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiBody({
    type: CreateWalletDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Post()
  create(@Body() createWalletDto: CreateWalletDto, @Request() req) {
    return this.walletsService.create(createWalletDto, req);
  }

  // Get own wallets
  @ApiOkResponse({
    description: 'OK',
    type: Wallet,
    isArray: true,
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
  @Get('')
  async findOwn(@Request() { user }) {
    const wallet = await this.walletsService.findOwn(user);
    if (!wallet) throw new NotFoundException();
    return wallet;
  }

  // Get the User wallets
  @ApiOkResponse({
    description: 'OK',
    type: Wallet,
    isArray: true,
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
  @Get('user/:id')
  async findOneByUser(
    @Param('id', ParseObjectIdPipe) id: string,
    @Request() req,
  ) {
    const wallet = await this.walletsService.findByUser(id, req);
    if (!wallet) throw new NotFoundException();
    return wallet;
  }

  // Get an Wallet
  @ApiOkResponse({
    description: 'OK',
    type: Wallet,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the Wallet',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get(':id')
  async findOne(@Param('id', ParseObjectIdPipe) id: string) {
    const wallet = await this.walletsService.findOne(id);
    if (!wallet) throw new NotFoundException();
    return wallet;
  }

  //Update a Wallet
  @ApiOkResponse({
    description: 'Ok',
    type: Wallet,
    isArray: false,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiQuery({
    name: 'balance',
    type: Boolean,
    description:
      'If you want update the value of the wallet, you must use this query parameter.',
  })
  @ApiParam({
    name: 'id',
    description: 'Identifier of the Wallet',
  })
  @ApiBody({
    type: UpdateWalletDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Patch(':id')
  update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateWalletDto: UpdateWalletDto,
    @Query('balance') balance: boolean,
    @Request() req,
  ) {
    if (balance) {
      return this.walletsService.addBalance(id, updateWalletDto, req);
    }
    return this.walletsService.update(id, updateWalletDto, req);
  }

  //Delete a Wallet
  @ApiOkResponse({
    description: 'OK',
    type: Wallet,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the Wallet',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string, @Request() { user }) {
    return this.walletsService.remove(id, user);
  }
}
