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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("../users/users.service");
const jwt_1 = require("@nestjs/jwt");
const bcrypt_1 = require("bcrypt");
let AuthService = class AuthService {
    constructor(usersService, jwtService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
    }
    async validateUser(email, pass) {
        const user = await this.usersService.findOneByEmail(email);
        if (user && user.password === pass) {
            return {
                id: user._id,
                admin: user.userType === 'Admin',
                name: user.name,
                email: user.email,
            };
        }
        return null;
    }
    async getInfo(id) {
        const user = await this.usersService.findOne(id);
        if (user) {
            return {
                _id: user._id,
                admin: user.userType === 'Admin',
                name: user.name,
                email: user.email,
                date: user.date
            };
        }
        return null;
    }
    async login(user) {
        console.log(user);
        const payload = await this.validateUser(user.email, user.password);
        if (payload) {
            const [access_token, refresh_token] = await Promise.all([
                await this.jwtService.signAsync(payload, {
                    expiresIn: 60 * 15 * 4 * 24,
                }),
                await this.jwtService.signAsync(payload, {
                    expiresIn: 60 * 60 * 24 * 7,
                }),
            ]);
            const myHash = await (0, bcrypt_1.hash)(refresh_token, 10);
            await this.usersService.updateOne({ _id: payload.id }, { $set: { myHash: myHash } });
            return {
                access_token,
                refresh_token,
                user: payload,
            };
        }
        else
            return {
                error: true,
            };
    }
    async logout(email, token) {
        try {
            return this.usersService.updateOne({ email: email }, { $set: { myHash: null } });
        }
        catch (e) {
            return { error: true };
        }
    }
};
AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService])
], AuthService);
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map