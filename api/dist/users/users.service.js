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
exports.UsersService = void 0;
const mongoose_1 = require("mongoose");
const mongoose_2 = require("@nestjs/mongoose");
const common_1 = require("@nestjs/common");
const user_schema_1 = require("./schemas/user.schema");
const auth_1 = require("firebase/auth");
let UsersService = class UsersService {
    constructor(userModel) {
        this.userModel = userModel;
    }
    async create(createUserDto) {
        const auth = (0, auth_1.getAuth)();
        const user = await (0, auth_1.createUserWithEmailAndPassword)(auth, createUserDto.email, createUserDto.password)
            .then(async (userCredential) => {
            const user = userCredential.user;
            const token = await user.getIdToken();
            const createdUser = new this.userModel(Object.assign(Object.assign({}, createUserDto), { date: new Date(createUserDto.date), userType: user_schema_1.userType.Admin, myHash: user.uid }));
            createdUser.save();
            return { token: token };
        })
            .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
        });
        return user;
    }
    async findAll() {
        return this.userModel.find();
    }
    async findOne(id) {
        return this.userModel.findById(id);
    }
    async findByHash(id) {
        return this.userModel.findOne({ myHash: id });
    }
    async findOneByEmail(email) {
        return this.userModel.findOne({ email: email });
    }
    async update(id, updateUserDto, req) {
        const u = await this.findByHash(req.user.id);
        if (!u) {
            throw new common_1.NotFoundException("The user which executes the request doesn't exists.");
        }
        if (u.userType !== 'Admin') {
            throw new common_1.BadRequestException('The user is not an admin.');
        }
        const userToUpdate = await this.userModel.findById(id);
        if (!userToUpdate) {
            throw new common_1.NotFoundException("The User to update doesn't exists");
        }
        updateUserDto.password = userToUpdate.password;
        updateUserDto.date = userToUpdate.date.toDateString();
        updateUserDto.name = userToUpdate.name;
        if (updateUserDto.userType === null) {
            updateUserDto.userType = userToUpdate.userType;
        }
        return this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true });
    }
    async updateMyInfo(id, updateUserDto) {
        const userToUpdate = await this.findByHash(id);
        if (!userToUpdate) {
            throw new common_1.NotFoundException("The User to update doesn't exists");
        }
        if (updateUserDto.password != null) {
            const auth = (0, auth_1.getAuth)();
            const user = auth.currentUser;
            const isSuccess = await (0, auth_1.updatePassword)(user, updateUserDto.password)
                .then(() => {
                return true;
            })
                .catch((error) => {
                console.log(error);
                return false;
            });
            if (!isSuccess) {
                throw new common_1.BadRequestException('Something was wrong when try to update the password.');
            }
            return this.userModel.findByIdAndUpdate(userToUpdate._id, updateUserDto, {
                new: true,
            });
        }
    }
    async updateOne(filter, updateUserDto) {
        await this.userModel.updateOne(filter, updateUserDto);
    }
    async remove(id) {
        return this.userModel.findByIdAndDelete(id);
    }
};
UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_1.Model])
], UsersService);
exports.UsersService = UsersService;
//# sourceMappingURL=users.service.js.map