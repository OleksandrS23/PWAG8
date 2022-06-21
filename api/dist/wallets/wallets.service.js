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
let WalletsService = class WalletsService {
    constructor(walletModel) {
        this.walletModel = walletModel;
    }
    async create(createWalletDto) {
        if (!(0, mongoose_1.isValidObjectId)(createWalletDto.user)) {
            throw new common_1.BadRequestException('Invalid ObjectId');
        }
        const { validDate } = createWalletDto;
        const arr = validDate.split('/');
        if (+arr[0] <= 0 || +arr[0] >= 13 || +arr[1] <= 22) {
            throw new common_1.BadRequestException('Invalid Card Date');
        }
        const createdWallet = new this.walletModel(Object.assign({}, createWalletDto));
        return createdWallet.save();
    }
    async findAll() {
        return this.walletModel.find();
    }
    async findOne(id) {
        return this.walletModel.findById(id).populate('user');
    }
    async findByUser(id) {
        return this.walletModel.find({ user: id });
    }
    async update(id, updateWalletDto) {
        return this.walletModel.findByIdAndUpdate(id, updateWalletDto);
    }
    async addBalance(id, updateWalletDto) {
        return this.walletModel.findOneAndUpdate({ _id: id }, { $inc: { value: updateWalletDto.value } });
    }
    remove(id) {
        return this.walletModel.findByIdAndDelete(id);
    }
};
WalletsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)(wallet_schema_1.Wallet.name)),
    __metadata("design:paramtypes", [mongoose_1.Model])
], WalletsService);
exports.WalletsService = WalletsService;
//# sourceMappingURL=wallets.service.js.map