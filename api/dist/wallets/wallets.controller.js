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
exports.WalletsController = void 0;
const common_1 = require("@nestjs/common");
const wallets_service_1 = require("./wallets.service");
const create_wallet_dto_1 = require("./dto/create-wallet.dto");
const update_wallet_dto_1 = require("./dto/update-wallet.dto");
const parse_object_id_pipe_1 = require("../utils/parse-object-id.pipe");
const passport_1 = require("@nestjs/passport");
const swagger_1 = require("@nestjs/swagger");
const wallet_schema_1 = require("./schemas/wallet.schema");
let WalletsController = class WalletsController {
    constructor(walletsService) {
        this.walletsService = walletsService;
    }
    create(createWalletDto, req) {
        return this.walletsService.create(createWalletDto, req);
    }
    async findOwn({ user }) {
        const wallet = await this.walletsService.findOwn(user);
        if (!wallet)
            throw new common_1.NotFoundException();
        return wallet;
    }
    async findOneByUser(id, req) {
        const wallet = await this.walletsService.findByUser(id, req);
        if (!wallet)
            throw new common_1.NotFoundException();
        return wallet;
    }
    async findOne(id) {
        const wallet = await this.walletsService.findOne(id);
        if (!wallet)
            throw new common_1.NotFoundException();
        return wallet;
    }
    update(id, updateWalletDto, balance, req) {
        if (balance) {
            return this.walletsService.addBalance(id, updateWalletDto, req);
        }
        return this.walletsService.update(id, updateWalletDto, req);
    }
    remove(id, { user }) {
        return this.walletsService.remove(id, user);
    }
};
__decorate([
    (0, swagger_1.ApiCreatedResponse)({
        description: 'Created',
        type: wallet_schema_1.Wallet,
        isArray: false,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiBody)({
        type: create_wallet_dto_1.CreateWalletDto,
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_wallet_dto_1.CreateWalletDto, Object]),
    __metadata("design:returntype", void 0)
], WalletsController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: wallet_schema_1.Wallet,
        isArray: true,
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the User',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WalletsController.prototype, "findOwn", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: wallet_schema_1.Wallet,
        isArray: true,
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the User',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)('user/:id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], WalletsController.prototype, "findOneByUser", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: wallet_schema_1.Wallet,
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the Wallet',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WalletsController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'Ok',
        type: wallet_schema_1.Wallet,
        isArray: false,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'balance',
        type: Boolean,
        description: 'If you want update the value of the wallet, you must use this query parameter.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Identifier of the Wallet',
    }),
    (0, swagger_1.ApiBody)({
        type: update_wallet_dto_1.UpdateWalletDto,
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Query)('balance')),
    __param(3, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_wallet_dto_1.UpdateWalletDto, Boolean, Object]),
    __metadata("design:returntype", void 0)
], WalletsController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: wallet_schema_1.Wallet,
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the Wallet',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], WalletsController.prototype, "remove", null);
WalletsController = __decorate([
    (0, swagger_1.ApiTags)('wallets'),
    (0, common_1.Controller)('wallets'),
    __metadata("design:paramtypes", [wallets_service_1.WalletsService])
], WalletsController);
exports.WalletsController = WalletsController;
//# sourceMappingURL=wallets.controller.js.map