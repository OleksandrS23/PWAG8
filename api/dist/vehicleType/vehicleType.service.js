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
exports.VehicleTypeService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("mongoose");
const mongoose_2 = require("@nestjs/mongoose");
const vehicleType_schema_1 = require("./schema/vehicleType.schema");
const users_service_1 = require("../users/users.service");
let VehicleTypeService = class VehicleTypeService {
    constructor(vehicleTypeModel, userService) {
        this.vehicleTypeModel = vehicleTypeModel;
        this.userService = userService;
    }
    async create(createVehicleTypeDto, user) {
        const u = await this.userService.findByHash(user.id);
        if (!u) {
            throw new common_1.NotFoundException("The user which executes the request doesn't exists.");
        }
        if (u.userType !== 'Admin') {
            throw new common_1.BadRequestException('The user is not an admin.');
        }
        const createdVehicleType = new this.vehicleTypeModel(createVehicleTypeDto);
        return createdVehicleType.save();
    }
    async findAll() {
        return this.vehicleTypeModel.find({});
    }
    async findOne(id) {
        return this.vehicleTypeModel.findById(id);
    }
    async update(id, updateVehicleTypeDto, user) {
        const u = await this.userService.findByHash(user.id);
        if (!u) {
            throw new common_1.NotFoundException("The user which executes the request doesn't exists.");
        }
        if (u.userType !== 'Admin') {
            throw new common_1.BadRequestException('The user is not an admin.');
        }
        return this.vehicleTypeModel.findByIdAndUpdate(id, updateVehicleTypeDto);
    }
    async remove(id, user) {
        const u = await this.userService.findByHash(user.id);
        if (!u) {
            throw new common_1.NotFoundException("The user which executes the request doesn't exists.");
        }
        if (u.userType !== 'Admin') {
            throw new common_1.BadRequestException('The user is not an admin.');
        }
        return this.vehicleTypeModel.findByIdAndDelete(id);
    }
};
VehicleTypeService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)(vehicleType_schema_1.VehicleType.name)),
    __metadata("design:paramtypes", [mongoose_1.Model,
        users_service_1.UsersService])
], VehicleTypeService);
exports.VehicleTypeService = VehicleTypeService;
//# sourceMappingURL=vehicleType.service.js.map