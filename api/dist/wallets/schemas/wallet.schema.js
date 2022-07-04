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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletSchema = exports.Wallet = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("../../users/schemas/user.schema");
let Wallet = class Wallet extends mongoose_2.Document {
};
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Wallet Name',
        type: String,
        default: 'Wallet',
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Wallet.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Wallet Card Number',
        type: Number,
        default: 1239091247123,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Wallet.prototype, "cardNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Card Valid Date',
        type: String,
        default: '02/04',
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Wallet.prototype, "validDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Card Code',
        type: Number,
        default: 123,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Wallet.prototype, "cvc", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User Wallet',
        type: user_schema_1.User,
    }),
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: user_schema_1.User.name,
    }),
    __metadata("design:type", user_schema_1.User)
], Wallet.prototype, "user", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Wallet Value',
        type: Number,
        default: 1,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Wallet.prototype, "value", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Is the Default Wallet',
        type: Boolean,
        default: true,
    }),
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], Wallet.prototype, "default", void 0);
Wallet = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Wallet);
exports.Wallet = Wallet;
exports.WalletSchema = mongoose_1.SchemaFactory.createForClass(Wallet);
//# sourceMappingURL=wallet.schema.js.map