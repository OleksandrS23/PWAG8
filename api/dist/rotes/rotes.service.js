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
const geolib_1 = require("geolib");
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
        const u = await this.userService.findOne(parseObject.transform(user.id));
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
            distance: createRotesDto.distance,
            duration: createRotesDto.duration,
            finish_flag: createRotesDto.finish_flag,
            user: u,
            vehicle: vehicle,
        };
        const createRote = new this.roteModel(rote);
        return await await createRote.save();
    }
    async findAll(page, perPage, filterRote, user) {
        var filter = {};
        if (user.admin) {
            if (filterRote.user) {
                Object.assign(filter, { user: filterRote.user });
            }
        }
        else {
            Object.assign(filter, { user: user.id });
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
            .skip((page - 1) * perPage)
            .limit(perPage);
        return results;
    }
    async findOne(id, user) {
        var filter = {};
        if (!user.admin) {
            Object.assign(filter, { user: new mongoose_1.default.Types.ObjectId(user.id) });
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
                    finish_flag: 1,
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
                    positions: 1,
                },
            },
        ]);
        if (!rote && !rote[0]) {
            throw new common_1.NotFoundException({
                message: "The Rote doesn't exists, please enter a valid Rote",
            });
        }
        var currentPoint = null;
        var distance = 0;
        var maxTime = null;
        var minTime = null;
        if (rote[0].positions)
            rote[0].positions.forEach((p) => {
                if (!maxTime || p.createdAt > maxTime)
                    maxTime = p.createdAt;
                if (!minTime || p.createdAt < minTime)
                    minTime = p.createdAt;
                p.location.forEach((l) => {
                    if (!currentPoint)
                        currentPoint = l.coordinates;
                    else
                        distance += (0, geolib_1.getDistance)({ latitude: currentPoint[1], longitude: currentPoint[0] }, { latitude: l.coordinates[1], longitude: l.coordinates[0] });
                });
            });
        rote[0].distance = distance;
        rote[0].duration = Math.round((maxTime - minTime) / 1000);
        rote[0].initialDateRote = minTime;
        rote[0].finalDateRote = maxTime;
        return rote[0];
    }
    async closeRoute(id, user, position) {
        const roteIsOpen = await this.roteModel.find({
            finish_flag: false,
            _id: id,
        });
        if (roteIsOpen) {
            throw new common_1.BadRequestException({
                message: "The route is already Closed or isn't created yet. Please choose a valid route.",
            });
        }
        const rote = await this.positionService.create(position, user);
        rote.finish_flag = true;
        rote.finalDateRote = new Date();
        rote.duration =
            (rote.finalDateRote.getTime() - rote.initialDateRote.getTime()) / 1000;
        const createRote = new this.roteModel(rote);
        await createRote.save();
        return true;
    }
    async update(id, updateRoteDto, user) {
        let errorList = new Array();
        if (updateRoteDto.finish_flag) {
            errorList.push('The flag finish only be updated to false.');
        }
        var filter = {};
        if (!user.admin) {
            Object.assign(filter, { user: user.id });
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
    async remove(id, user) {
        var filter = {};
        if (!user.admin) {
            Object.assign(filter, { user: user.id });
        }
        Object.assign(filter, { _id: id });
        const rote = await this.roteModel.find(filter);
        if (rote === undefined || rote.length == 0) {
            throw new common_1.BadRequestException({
                message: "The Rote doesn't exists, please enter a valid Rote.",
            });
        }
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