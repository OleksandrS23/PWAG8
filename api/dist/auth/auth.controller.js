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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const auth_service_1 = require("./auth.service");
const user_login_dto_1 = require("./dto/user-login.dto");
const token_dto_1 = require("./dto/token.dto");
const passport_1 = require("@nestjs/passport");
const reset_password_dto_1 = require("./dto/reset-password.dto");
const swagger_1 = require("@nestjs/swagger");
const getinfo_dto_1 = require("./dto/getinfo.dto");
let AuthController = class AuthController {
    constructor(authService) {
        this.authService = authService;
    }
    async login(userLoginDto) {
        return this.authService.login(userLoginDto);
    }
    async resetPassword(emailBody) {
        return this.authService.resetPassword(emailBody);
    }
    getProfile(req) {
        return this.authService.getInfo(req.user.id);
    }
    async logout(req) {
        return this.authService.logout();
    }
};
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: token_dto_1.TokenDto,
        isArray: false,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiBody)({
        type: user_login_dto_1.UserLoginDto,
    }),
    (0, common_1.Post)('auth/login'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_login_dto_1.UserLoginDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiBody)({
        type: reset_password_dto_1.ResetPassword,
    }),
    (0, common_1.Post)('auth/resetPassword'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [reset_password_dto_1.ResetPassword]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "resetPassword", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: getinfo_dto_1.GetInfoDto,
        isArray: false,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)('auth'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "getProfile", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Post)('auth/logout'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
AuthController = __decorate([
    (0, swagger_1.ApiTags)('auth'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map