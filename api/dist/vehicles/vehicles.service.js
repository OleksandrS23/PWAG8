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
exports.VehiclesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("mongoose");
const mongoose_2 = require("@nestjs/mongoose");
const vehicles_schema_1 = require("./schema/vehicles.schema");
const users_service_1 = require("../users/users.service");
const socket_service_1 = require("../websocket/socket.service");
let VehiclesService = class VehiclesService {
    constructor(vehicleModel, userService, socket) {
        this.vehicleModel = vehicleModel;
        this.userService = userService;
        this.socket = socket;
    }
    async create(createVehicleDto, user) {
        const u = await this.userService.findByHash(user.id);
        if (!u) {
            throw new common_1.NotFoundException("The user which executes the request doesn't exists.");
        }
        if (u.userType !== 'Admin') {
            throw new common_1.BadRequestException('The user is not an admin.');
        }
        this.socket.socket.emit('newVehicle', createVehicleDto.lastPosition);
        const createdVehicle = new this.vehicleModel(createVehicleDto);
        return createdVehicle.save();
    }
    async findAll(page, perPage, latitude, longitude, maxDistance, nQuadro) {
        let findParams = {};
        if (!!latitude && !!longitude && !!maxDistance) {
            findParams = {
                'lastPosition.location': {
                    $near: {
                        $geometry: {
                            type: 'Point',
                            coordinates: [longitude, latitude],
                        },
                        $maxDistance: maxDistance,
                    },
                },
            };
        }
        if (nQuadro)
            findParams['nQuadro'] = { $regex: nQuadro, $options: 'i' };
        const query = this.vehicleModel.find(findParams);
        const results = await query
            .clone()
            .skip((page - 1) * perPage)
            .limit(perPage)
            .populate('tipo utilizadorReserva');
        return results;
    }
    async findOne(id) {
        return this.vehicleModel.findById(id).populate('tipo utilizadorReserva');
    }
    async update(id, updateVehicleDto, user) {
        if (updateVehicleDto.reservada === false) {
            updateVehicleDto.utilizadorReserva = null;
            updateVehicleDto.tempoReservada = null;
        }
        else {
            const u = await this.userService.findByHash(user.id);
            if (!u) {
                throw new common_1.NotFoundException("The user doesn't exists.");
            }
            updateVehicleDto.utilizadorReserva = u._id;
        }
        return this.vehicleModel.findByIdAndUpdate(id, updateVehicleDto, {
            new: true,
        });
    }
    async remove(id, user) {
        const u = await this.userService.findByHash(user.id);
        if (!u) {
            throw new common_1.NotFoundException("The user which executes the request doesn't exists.");
        }
        if (u.userType !== 'Admin') {
            throw new common_1.BadRequestException('The user is not an admin.');
        }
        return this.vehicleModel.findByIdAndDelete(id);
    }
    async getVehiclesPerRange(latitude, longitude, maxDistance) {
        if (!latitude || !longitude || !maxDistance) {
            throw new common_1.NotFoundException({
                message: 'All the fields are mandatory',
            });
        }
        let condition = {
            lastPosition: {
                $near: {
                    $maxDistance: maxDistance,
                    $geometry: {
                        type: 'Point',
                        coordinates: [latitude, longitude],
                    },
                },
            },
        };
        return this.vehicleModel.find(condition).populate('tipo');
    }
    async findVehicleType() {
        const result = await this.vehicleModel.aggregate([
            {
                $lookup: {
                    from: 'vehicletypes',
                    localField: 'tipo',
                    foreignField: '_id',
                    as: 'tipo',
                },
            },
            {
                $unwind: '$tipo',
            },
            {
                $group: {
                    _id: '$tipo',
                    total: {
                        $count: {},
                    },
                },
            },
        ]);
        return result;
    }
    async findVehicleStatus() {
        const result = await this.vehicleModel.aggregate([
            {
                $project: {
                    estado: { $ifNull: ['$estado', 'Disponível'] },
                },
            },
            {
                $group: {
                    _id: '$estado',
                    total: {
                        $count: {},
                    },
                },
            },
        ]);
        return result;
    }
};
VehiclesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)(vehicles_schema_1.Vehicle.name)),
    __metadata("design:paramtypes", [mongoose_1.Model,
        users_service_1.UsersService,
        socket_service_1.SocketService])
], VehiclesService);
exports.VehiclesService = VehiclesService;
//# sourceMappingURL=vehicles.service.js.map