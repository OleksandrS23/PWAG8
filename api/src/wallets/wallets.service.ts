import { Model, isValidObjectId } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { UpdateWalletDto } from './dto/update-wallet.dto';
import { Wallet } from './schemas/wallet.schema';
import { ParseObjectIdPipe } from '../utils/parse-object-id.pipe';

@Injectable()
export class WalletsService {
  constructor(
    @InjectModel(Wallet.name)
    private walletModel: Model<Wallet>,
  ) {}

  async create(
    createWalletDto: CreateWalletDto,
    user_id: string,
  ): Promise<Wallet> {
    if (!isValidObjectId(user_id)) {
      throw new BadRequestException('Invalid ObjectId');
    }
    const { validDate } = createWalletDto;
    const arr = validDate.split('/');
    if (+arr[0] <= 0 || +arr[0] >= 13 || +arr[1] <= 22) {
      throw new BadRequestException('Invalid Card Date');
    }
    const createdWallet = new this.walletModel({
      user: user_id,
      ...createWalletDto,
    });
    return createdWallet.save();
  }

  async findAll() {
    return this.walletModel.find();
  }

  async findOne(id: string) {
    return this.walletModel.findById(id).populate('user');
  }

  async findByUser(id: string) {
    return this.walletModel.find({ user: id });
  }

  async update(
    id: string,
    updateWalletDto: UpdateWalletDto,
    user_id: string,
  ): Promise<Wallet> {
    if (updateWalletDto.default == true) {
      this.walletModel.updateMany(
        { user: user_id, _id: { $ne: id } },
        { $set: { default: false } },
        { multi: true },
        function (err, docs) {},
      );
    }
    return this.walletModel.findByIdAndUpdate(id, updateWalletDto, {
      new: true,
    });
  }

  /*
        {
          $set: {
            default: {
              _id: [
                {
                  case: id,
                  then: true,
                },
              ],
              default: false,
            },
          },
        },*/

  async addBalance(
    id: string,
    updateWalletDto: UpdateWalletDto,
  ): Promise<Wallet> {
    return this.walletModel.findOneAndUpdate(
      { _id: id },
      { $inc: { value: updateWalletDto.value } },
    );
  }

  remove(id: string) {
    return this.walletModel.findByIdAndDelete(id);
  }
}
