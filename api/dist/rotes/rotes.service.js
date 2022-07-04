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
const positions_service_1 = require("../positions/positions.service");
const update_vehicles_dto_1 = require("../vehicles/dto/update-vehicles.dto");
const pushNotifications_1 = require("../utils/pushNotifications");
let RotesService = class RotesService {
    constructor(roteModel, vehicleService, userService, positionService) {
        this.roteModel = roteModel;
        this.vehicleService = vehicleService;
        this.userService = userService;
        this.positionService = positionService;
    }
    async create(createRotesDto, user) {
        const parseObject = new parse_object_id_pipe_1.ParseObjectIdPipe();
        let errorList = new Array();
        if (createRotesDto.cost && createRotesDto.cost < 0) {
            errorList.push('Cost must be higher than zero.');
        }
        if (createRotesDto.distance && createRotesDto.distance < 0) {
            errorList.push('Distance must be higher than zero.');
        }
        if (createRotesDto.duration && createRotesDto.duration < 0) {
            errorList.push('Duration must be higher than zero.');
        }
        const vehicle = await this.vehicleService.findOne(parseObject.transform(createRotesDto.vehicle));
        if (!vehicle) {
            errorList.push("Vehicle doesn't exists, enter a valid vehicle.");
        }
        else {
            if (vehicle.estado != 'Disponível') {
                errorList.push('This vehicle is not available.');
            }
        }
        const u = await this.userService.findByHash(user.id);
        if (!u) {
            errorList.push("User doesn't exists, enter a valid user.");
        }
        if (errorList.length > 0) {
            throw new common_1.BadRequestException({
                message: errorList,
            });
        }
        const initDate = new Date();
        const rote = {
            year: +initDate.getFullYear(),
            month: +initDate.getMonth() + 1,
            day: +initDate.getDate(),
            initialDateRote: initDate,
            finalDateRote: null,
            cost: vehicle.tipo.valor,
            distance: 0,
            duration: 0,
            finish_flag: createRotesDto.finish_flag,
            user: u,
            vehicle: vehicle,
        };
        const updateVehicle = new update_vehicles_dto_1.UpdateVehiclesDto();
        updateVehicle.estado = 'Ocupado';
        const updated = await this.vehicleService.update(vehicle.id, updateVehicle, user);
        const createRote = new this.roteModel(rote);
        if (updated) {
            return await createRote.save();
        }
        else {
            throw new common_1.BadRequestException('Something got wrong. We are sorry ;(');
        }
    }
    async findWeek(page) {
        const today = new Date();
        const firstWeek = new Date(today.setDate(today.getDate() - 7 * page));
        const lastWeek = new Date(today.setDate(today.getDate() + 7));
        const filter = {
            initialDateRote: {
                $gte: firstWeek,
                $lte: lastWeek,
            },
        };
        const result = await this.roteModel.aggregate([
            {
                $match: filter,
            },
            {
                $group: {
                    _id: {
                        $dateToString: { format: '%Y-%m-%d', date: '$initialDateRote' },
                    },
                    totalTrips: {
                        $count: {},
                    },
                },
            },
        ]);
        return result;
    }
    async findVehicleType(page) {
        const today = new Date();
        const firstWeek = new Date(today.setDate(today.getDate() - 7 * page));
        const lastWeek = new Date(today.setDate(today.getDate() + 7));
        const filter = {
            initialDateRote: {
                $gte: firstWeek,
                $lte: lastWeek,
            },
        };
        const result = await this.roteModel.aggregate([
            {
                $match: filter,
            },
            {
                $lookup: {
                    from: 'vehicles',
                    localField: 'vehicle',
                    foreignField: '_id',
                    as: 'vehicle',
                },
            },
            {
                $lookup: {
                    from: 'vehicletypes',
                    localField: 'vehicle.tipo',
                    foreignField: '_id',
                    as: 'vehicletype',
                },
            },
            {
                $unwind: '$vehicletype',
            },
            {
                $group: {
                    _id: {
                        day: {
                            $dateToString: { format: '%Y-%m-%d', date: '$initialDateRote' },
                        },
                        vehicleType: '$vehicletype',
                    },
                    totalTrips: {
                        $count: {},
                    },
                },
            },
        ]);
        return result;
    }
    async findAll(page, perPage, filterRote, user) {
        var filter = {};
        const u = await this.userService.findByHash(user.id);
        if (!u) {
            throw new common_1.NotFoundException("User doesn't exists, enter a valid user.");
        }
        if (u.userType.toString() === 'Admin') {
            if (filterRote.user) {
                Object.assign(filter, { user: filterRote.user });
            }
        }
        else {
            Object.assign(filter, { user: u.id });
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
            .populate({
            path: 'user',
            select: '_id name userType',
        })
            .populate({
            path: 'vehicle',
            populate: { path: 'tipo' },
        })
            .sort({ initialDateRote: -1 })
            .skip((page - 1) * perPage)
            .limit(perPage);
        return results;
    }
    async findOne(id, user) {
        var filter = {};
        const u = await this.userService.findByHash(user.id);
        if (!u) {
            throw new common_1.NotFoundException("User doesn't exists, enter a valid user.");
        }
        if (u.userType.toString() !== 'Admin') {
            Object.assign(filter, {
                user: new mongoose_1.default.Types.ObjectId(user.id),
            });
        }
        Object.assign(filter, { _id: new mongoose_1.default.Types.ObjectId(id) });
        const rote = await this.roteModel.aggregate([
            {
                $match: filter,
            },
            {
                $lookup: {
                    from: 'users',
                    localField: 'user',
                    foreignField: '_id',
                    as: 'user',
                },
            },
            {
                $unwind: '$user',
            },
            {
                $lookup: {
                    from: 'vehicles',
                    localField: 'vehicle',
                    foreignField: '_id',
                    as: 'vehicle',
                },
            },
            {
                $unwind: '$vehicle',
            },
            {
                $lookup: {
                    from: 'vehicletypes',
                    localField: 'vehicle.tipo',
                    foreignField: '_id',
                    as: 'vehicle.tipo',
                },
            },
            {
                $unwind: '$vehicle.tipo',
            },
            {
                $lookup: {
                    from: 'positions',
                    localField: '_id',
                    foreignField: 'rote',
                    as: 'positions',
                },
            },
            {
                $project: {
                    _id: 1,
                    year: 1,
                    month: 1,
                    day: 1,
                    cost: 1,
                    duration: 1,
                    distance: 1,
                    finish_flag: 1,
                    finalDateRote: 1,
                    initialDateRote: 1,
                    user: {
                        _id: 1,
                        email: 1,
                        name: 1,
                    },
                    vehicle: {
                        _id: 1,
                        nQuadro: 1,
                        tipo: 1,
                        estado: 1,
                        lastPosition: 1,
                        reservada: 1,
                        tempoReservada: 1,
                        utilizadorReserva: 1,
                    },
                    locations: '$positions',
                },
            },
        ]);
        if (rote && rote.length <= 0) {
            throw new common_1.NotFoundException({
                message: "The Rote doesn't exists, please enter a valid Rote",
            });
        }
        return rote[0];
    }
    async closeRoute(id, position, user, pushNotificationToken) {
        const roteIsOpen = await this.roteModel.findOne({
            finish_flag: true,
            _id: id,
        });
        if (roteIsOpen) {
            throw new common_1.BadRequestException({
                message: "The route is already Closed or isn't created yet. Please choose a valid route.",
            });
        }
        position.rote = new mongoose_1.default.Types.ObjectId(id);
        const rote = await this.positionService.create(position, user);
        rote.finish_flag = true;
        rote.finalDateRote = new Date();
        rote.duration = Math.round((rote.finalDateRote.getTime() - rote.initialDateRote.getTime()) / 1000);
        const updateVehicle = new update_vehicles_dto_1.UpdateVehiclesDto();
        updateVehicle.estado = 'Disponível';
        const updated = await this.vehicleService.update(rote.vehicle._id, updateVehicle, user);
        if (updated) {
            const createRote = new this.roteModel(rote);
            await createRote.save();
            (0, pushNotifications_1.sendNotification)(pushNotificationToken, "Cykel", "O que achou da viagem?");
            return true;
        }
        else {
            throw new common_1.BadRequestException('Something went wrong. We are sorry ;(');
        }
    }
    async update(id, updateRoteDto, user) {
        let errorList = new Array();
        if (!updateRoteDto.finish_flag) {
            errorList.push('The flag finish only be updated to true.');
        }
        var filter = {};
        const u = await this.userService.findByHash(user.id);
        if (!u) {
            throw new common_1.NotFoundException("User doesn't exists, enter a valid user.");
        }
        if (u.userType.toString() !== 'Admin') {
            Object.assign(filter, { user: new mongoose_1.default.Types.ObjectId(user.id) });
        }
        Object.assign(filter, { _id: id });
        const rote = await this.roteModel.find(filter);
        if (rote === undefined || rote.length == 0) {
            errorList.push("The Rote doesn't exists, please enter a valid Rote.");
        }
        if (errorList.length > 0) {
            throw new common_1.BadRequestException({
                message: errorList,
            });
        }
        return this.roteModel
            .findByIdAndUpdate({ _id: id }, updateRoteDto, {
            new: true,
        })
            .populate({ path: 'user', select: '_id name userType' })
            .populate({ path: 'vehicle', populate: { path: 'tipo' } });
    }
    async updateRouteForPosition(route) {
        return await this.roteModel.findByIdAndUpdate(route._id, route, {
            new: true,
        });
    }
    async remove(id, user) {
        var filter = {};
        const u = await this.userService.findByHash(user.id);
        if (!u) {
            throw new common_1.NotFoundException("User doesn't exists, enter a valid user.");
        }
        if (u.userType.toString() !== 'Admin') {
            Object.assign(filter, { user: new mongoose_1.default.Types.ObjectId(user.id) });
        }
        Object.assign(filter, { _id: id });
        const rote = await this.roteModel.find(filter);
        if (rote === undefined || rote.length <= 0) {
            throw new common_1.BadRequestException({
                message: "The Rote doesn't exists, please enter a valid Rote.",
            });
        }
        await this.positionService.deletePositionsForARoute(rote[0]._id);
        return this.roteModel
            .findOneAndDelete(filter)
            .populate({ path: 'user', select: '_id name userType' })
            .populate({ path: 'vehicle', populate: { path: 'tipo' } });
    }
};
RotesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)(rote_schema_1.Rote.name)),
    __param(3, (0, common_1.Inject)((0, common_1.forwardRef)(() => positions_service_1.PositionsService))),
    __metadata("design:paramtypes", [mongoose_1.Model,
        vehicles_service_1.VehiclesService,
        users_service_1.UsersService,
        positions_service_1.PositionsService])
], RotesService);
exports.RotesService = RotesService;
//# sourceMappingURL=rotes.service.js.map