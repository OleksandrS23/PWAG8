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
const auth_1 = require("firebase/auth");
const token_dto_1 = require("./dto/token.dto");
const getinfo_dto_1 = require("./dto/getinfo.dto");
let AuthService = class AuthService {
    constructor(usersService) {
        this.usersService = usersService;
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
        const user = await this.usersService.findByHash(id);
        if (user) {
            const info = new getinfo_dto_1.GetInfoDto();
            info._id = user._id;
            info.admin = user.userType;
            info.name = user.name;
            info.email = user.email;
            info.date = user.date;
            return info;
        }
        return null;
    }
    async login(user) {
        const auth = (0, auth_1.getAuth)();
        const userLogin = await (0, auth_1.signInWithEmailAndPassword)(auth, user.email, user.password)
            .then(async (userCredential) => {
            const user = userCredential.user;
            const token = await user.getIdToken();
            return { token: token };
        })
            .catch((error) => {
            throw new common_1.BadRequestException({
                'Error Code': error.code,
                'Error Message': error.message,
            });
        });
        const token = new token_dto_1.TokenDto();
        token.token = userLogin.token;
        return token;
    }
    async resetPassword(emailBody) {
        const auth = (0, auth_1.getAuth)();
        return await (0, auth_1.sendPasswordResetEmail)(auth, emailBody.email)
            .then((userInfo) => {
            return true;
        })
            .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            throw new common_1.BadRequestException({
                'Error Code': error.code,
                'Error Message': error.message,
            });
        });
    }
    async logout() {
        try {
            const auth = (0, auth_1.getAuth)();
            await (0, auth_1.signOut)(auth)
                .then(() => {
                console.log('Auth: ', auth);
            })
                .catch((error) => {
                console.log(error);
            });
        }
        catch (e) {
            return { error: true };
        }
    }
};
AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], AuthService);
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map