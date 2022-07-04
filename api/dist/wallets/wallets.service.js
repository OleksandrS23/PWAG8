"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletsService = void 0;
const mongoose_1 = require("mongoose");
const mongoose_2 = require("@nestjs/mongoose");
const common_1 = require("@nestjs/common");
const wallet_schema_1 = require("./schemas/wallet.schema");
const common_2 = require("@nestjs/common");
const users_service_1 = require("../users/users.service");
let WalletsService = class WalletsService {
    constructor(walletModel, userService) {
        this.walletModel = walletModel;
        this.userService = userService;
    }
    async create(createWalletDto, req) {
        const u = await this.userService.findByHash(req.user.id);
        if (!u) {
            throw new common_2.NotFoundException("The user doesn't exists.");
        }
        const { validDate } = createWalletDto;
        const arr = validDate.split('/');
        if (+arr[0] <= 0 || +arr[0] >= 13 || +arr[1] <= 22) {
            throw new common_1.BadRequestException('Invalid Card Date');
        }
        const createdWallet = new this.walletModel(Object.assign({ user: u._id }, createWalletDto));
        return createdWallet.save();
    }
    async findAll() {
        return this.walletModel.find();
    }
    async findOne(id) {
        return this.walletModel.findById(id).populate('user');
    }
    async findOwn(user) {
        const u = await this.userService.findByHash(user.id);
        if (!u) {
            throw new common_2.NotFoundException("The user which executes the request doesn't exists.");
        }
        if (u.userType !== 'Admin') {
            throw new common_1.BadRequestException('The user is not an admin.');
        }
        const userToGetWallet = await this.userService.findOne(u._id);
        if (!userToGetWallet) {
            throw new common_2.NotFoundException("The user which you request the wallet doesn't exists.");
        }
        return this.walletModel.find({ user: userToGetWallet._id });
    }
    async findByUser(id, req) {
        const u = await this.userService.findByHash(req.user.id);
        if (!u) {
            throw new common_2.NotFoundException("The user which executes the request doesn't exists.");
        }
        if (u.userType !== 'Admin') {
            throw new common_1.BadRequestException('The user is not an admin.');
        }
        const userToGetWallet = await this.userService.findOne(id);
        if (!userToGetWallet) {
            throw new common_2.NotFoundException("The user which you request the wallet doesn't exists.");
        }
        return this.walletModel.find({ user: userToGetWallet._id });
    }
    async update(id, updateWalletDto, req) {
        const u = await this.userService.findByHash(req.user.id);
        if (!u) {
            throw new common_2.NotFoundException("The user doesn't exists.");
        }
        if (updateWalletDto.default == true) {
            this.walletModel.updateMany({ user: u._id, _id: { $ne: id } }, { $set: { default: false } }, { multi: true }, function (err, docs) { });
        }
        return this.walletModel.findByIdAndUpdate(id, updateWalletDto, {
            new: true,
        });
    }
    async addBalance(id, updateWalletDto, req) {
        return this.walletModel.findOneAndUpdate({ _id: id }, { $inc: { value: updateWalletDto.value } }, { new: true });
    }
    async remove(id, user) {
        const u = await this.userService.findByHash(user.id);
        if (!u) {
            throw new common_2.NotFoundException("The user which executes the request doesn't exists.");
        }
        const w = await this.walletModel.findOne({ id: id, user: u._id });
        if (!w) {
            throw new common_2.NotFoundException("The wallet doesn't exists or the wallet to this user doesn't exists");
        }
        return this.walletModel.findByIdAndDelete(id);
    }
};
WalletsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)(wallet_schema_1.Wallet.name)),
    __metadata("design:paramtypes", [mongoose_1.Model,
        users_service_1.UsersService])
], WalletsService);
exports.WalletsService = WalletsService;
//# sourceMappingURL=wallets.service.js.map