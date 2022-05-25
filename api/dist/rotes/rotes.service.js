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
exports.RotesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("mongoose");
const mongoose_2 = require("@nestjs/mongoose");
const rote_schema_1 = require("./schema/rote.schema");
const users_service_1 = require("./../users/users.service");
const parse_object_id_pipe_1 = require("../utils/parse-object-id.pipe");
const vehicles_service_1 = require("../vehicles/vehicles.service");
let RotesService = class RotesService {
    constructor(roteModel, userService, vehicleService) {
        this.roteModel = roteModel;
        this.userService = userService;
        this.vehicleService = vehicleService;
    }
    async create(createRotesDto) {
        const parseObject = new parse_object_id_pipe_1.ParseObjectIdPipe();
        const vehicle = await this.vehicleService.findOne(parseObject.transform(createRotesDto.vehicle));
        if (!vehicle) {
            throw new common_1.NotFoundException({
                message: "Vehicle doesn't exists, enter a valid vehicle.",
            });
        }
        const user = await this.userService.findOne(parseObject.transform(createRotesDto.user));
        if (!user) {
            throw new common_1.NotFoundException({
                message: "User doesn't exists, enter a valid user.",
            });
        }
        const initDate = new Date();
        const rote = {
            year: +initDate.getFullYear(),
            month: +initDate.getMonth() + 1,
            day: +initDate.getDate(),
            cost: createRotesDto.cost,
            distance: createRotesDto.distance,
            duration: createRotesDto.duration,
            finish_flag: createRotesDto.finish_flag,
            user: createRotesDto.user.toString(),
            vehicle: createRotesDto.vehicle.toString(),
        };
        const createRote = new this.roteModel(rote);
        return createRote.save();
    }
    async findAll(page, perPage, filterRote) {
        var filter = {};
        if (filterRote.user) {
            console.log('Entrei no user id');
            Object.assign(filter, { user: filterRote.user });
        }
        if (filterRote.vehicle) {
            Object.assign(filter, { vehicle: filterRote.vehicle });
        }
        if (filterRote.finish_flag) {
            var isCloseOrAlive = filterRote.finish_flag === 'true';
            Object.assign(filter, { finish_flag: isCloseOrAlive });
        }
        const query = this.roteModel.find(filter);
        const results = await query
            .clone()
            .skip((page - 1) * perPage)
            .limit(perPage);
        return { results };
    }
    async findOne(id) {
        const rote = this.roteModel.findById(id);
        if (!rote) {
            return null;
        }
        return rote;
    }
    async update(id, updateRoteDto) {
        if (updateRoteDto.finish_flag) {
            return null;
        }
        return this.roteModel.findByIdAndUpdate({ _id: id }, updateRoteDto, {
            new: true,
        });
    }
    async remove(id) {
        return this.roteModel.findByIdAndDelete({ _id: id });
    }
};
RotesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)(rote_schema_1.Rote.name)),
    __metadata("design:paramtypes", [mongoose_1.Model,
        users_service_1.UsersService,
        vehicles_service_1.VehiclesService])
], RotesService);
exports.RotesService = RotesService;
//# sourceMappingURL=rotes.service.js.map