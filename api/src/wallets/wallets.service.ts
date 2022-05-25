import { Model,isValidObjectId } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable,BadRequestException } from '@nestjs/common';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { UpdateWalletDto } from './dto/update-wallet.dto';
import { Wallet } from './schemas/wallet.schema';
import {ParseObjectIdPipe} from '../utils/parse-object-id.pipe'

@Injectable()
export class WalletsService {
  constructor(
    @InjectModel(Wallet.name)
    private walletModel: Model<Wallet>,
  ) {}

  async create(createWalletDto: CreateWalletDto):Promise<Wallet> {
    if (!isValidObjectId(createWalletDto.user)) {
      throw new BadRequestException('Invalid ObjectId');
    }
    const createdWallet = new this.walletModel({...createWalletDto, date: new Date()});
    return createdWallet.save();
  }

  async findAll() {
    return  this.walletModel.find();
  }

  async findOne(id: string) {
    return this.walletModel.findById(id).populate("user");
  }

  async findOneByUser(id: string) {
    return this.walletModel.findOne({user:id});
  }

  async update(id: string, updateWalletDto: UpdateWalletDto):Promise<Wallet>  {
    return this.walletModel.findByIdAndUpdate(id,updateWalletDto);
  }

  remove(id: string) {
    return this.walletModel.findByIdAndDelete(id);
  }
}
