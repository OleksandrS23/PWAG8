import { Model, isValidObjectId } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { UpdateWalletDto } from './dto/update-wallet.dto';
import { Wallet } from './schemas/wallet.schema';
import { ParseObjectIdPipe } from '../utils/parse-object-id.pipe';
import { NotFoundException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class WalletsService {
  constructor(
    @InjectModel(Wallet.name)
    private walletModel: Model<Wallet>,
    private readonly userService: UsersService,
  ) {}

  async create(createWalletDto: CreateWalletDto, req: any): Promise<Wallet> {
    //1º - Validate if the user exists
    const u = await this.userService.findByHash(req.user.id);
    if (!u) {
      throw new NotFoundException("The user doesn't exists.");
    }

    /*
    if (!isValidObjectId(createWalletDto.user)) {
      throw new BadRequestException('Invalid ObjectId');
    }
    */

    const { validDate } = createWalletDto;
    const arr = validDate.split('/');
    if (+arr[0] <= 0 || +arr[0] >= 13 || +arr[1] <= 22) {
      throw new BadRequestException('Invalid Card Date');
    }

    const createdWallet = new this.walletModel({
      user: u._id,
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

  async findOwn(user: any) {
    //Get the user which execute the request
    const u = await this.userService.findByHash(user.id);
    if (!u) {
      throw new NotFoundException(
        "The user which executes the request doesn't exists.",
      );
    }

    //Check if is an admin
    if (u.userType !== 'Admin') {
      throw new BadRequestException('The user is not an admin.');
    }

    //1º - Validate if the user exists
    const userToGetWallet = await this.userService.findOne(u._id);
    if (!userToGetWallet) {
      throw new NotFoundException(
        "The user which you request the wallet doesn't exists.",
      );
    }

    return this.walletModel.find({ user: userToGetWallet._id });
  }

  async findByUser(id: string, req: any) {
    //Get the user which execute the request
    const u = await this.userService.findByHash(req.user.id);
    if (!u) {
      throw new NotFoundException(
        "The user which executes the request doesn't exists.",
      );
    }

    //Check if is an admin
    if (u.userType !== 'Admin') {
      throw new BadRequestException('The user is not an admin.');
    }

    //1º - Validate if the user exists
    const userToGetWallet = await this.userService.findOne(id);
    if (!userToGetWallet) {
      throw new NotFoundException(
        "The user which you request the wallet doesn't exists.",
      );
    }

    return this.walletModel.find({ user: userToGetWallet._id });
  }

  async update(
    id: string,
    updateWalletDto: UpdateWalletDto,
    req: any,
  ): Promise<Wallet> {
    //1º - Validate if the user exists
    const u = await this.userService.findByHash(req.user.id);
    if (!u) {
      throw new NotFoundException("The user doesn't exists.");
    }

    if (updateWalletDto.default == true) {
      this.walletModel.updateMany(
        { user: u._id, _id: { $ne: id } },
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
    req: any,
  ): Promise<Wallet> {
    return this.walletModel.findOneAndUpdate(
      { _id: id },
      { $inc: { value: updateWalletDto.value } },
      { new: true },
    );
  }

  async remove(id: string, user: any) {
    //Get the user which execute the request
    const u = await this.userService.findByHash(user.id);
    if (!u) {
      throw new NotFoundException(
        "The user which executes the request doesn't exists.",
      );
    }

    const w = await this.walletModel.findOne({ id: id, user: u._id });

    if (!w) {
      throw new NotFoundException(
        "The wallet doesn't exists or the wallet to this user doesn't exists",
      );
    }

    return this.walletModel.findByIdAndDelete(id);
  }
}
