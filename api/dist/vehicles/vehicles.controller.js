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
exports.VehiclesController = void 0;
const common_1 = require("@nestjs/common");
const vehicles_service_1 = require("./vehicles.service");
const create_vehicles_dto_1 = require("./dto/create-vehicles.dto");
const update_vehicles_dto_1 = require("./dto/update-vehicles.dto");
const distance_filter_params_dto_1 = require("./dto/distance-filter-params.dto");
const pagination_params_dto_1 = require("../utils/pagination/pagination-params.dto");
const parse_object_id_pipe_1 = require("../utils/parse-object-id.pipe");
const passport_1 = require("@nestjs/passport");
const socket_service_1 = require("../websocket/socket.service");
const swagger_1 = require("@nestjs/swagger");
const vehicles_schema_1 = require("./schema/vehicles.schema");
const statistics_dto_1 = require("../rotes/dto/statistics.dto");
let VehiclesController = class VehiclesController {
    constructor(vehicleService, socket) {
        this.vehicleService = vehicleService;
        this.socket = socket;
    }
    async create(createVehicleDto, { user }) {
        return this.vehicleService.create(createVehicleDto, user);
    }
    async findAll({ page, perPage, nQuadro }, { latitude, longitude, maxDistance }) {
        return this.vehicleService.findAll(page, perPage, latitude || null, longitude || null, maxDistance || null, nQuadro || null);
    }
    async getVehiclesPerArea({ latitude, longitude, maxDistance }) {
        return this.vehicleService.getVehiclesPerRange(latitude, longitude, maxDistance);
    }
    findWeek(type) {
        switch (type) {
            case 'vehicleType':
                return this.vehicleService.findVehicleType();
            case 'status':
                return this.vehicleService.findVehicleStatus();
            default:
                throw new common_1.NotFoundException();
        }
    }
    async findOne(id) {
        const result = await this.vehicleService.findOne(id);
        if (result)
            return result;
        else
            throw new common_1.NotFoundException();
    }
    async update(id, updateVehicleDto, { user }) {
        return this.vehicleService.update(id, updateVehicleDto, user);
    }
    async remove(id, { user }) {
        return this.vehicleService.remove(id, user);
    }
};
__decorate([
    (0, swagger_1.ApiCreatedResponse)({
        description: 'Created',
        type: vehicles_schema_1.Vehicle,
        isArray: false,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiBody)({
        type: create_vehicles_dto_1.CreateVehiclesDto,
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_vehicles_dto_1.CreateVehiclesDto, Object]),
    __metadata("design:returntype", Promise)
], VehiclesController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: vehicles_schema_1.Vehicle,
        isArray: true,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiQuery)({ name: 'page', type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'perPage', type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'nQuadro', type: String }),
    (0, swagger_1.ApiQuery)({ name: 'latitude', type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'longitude', type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'maxDistance', type: Number }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pagination_params_dto_1.PaginationParamsDto,
        distance_filter_params_dto_1.DistanceFilterParamsDto]),
    __metadata("design:returntype", Promise)
], VehiclesController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: vehicles_schema_1.Vehicle,
        isArray: true,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiQuery)({ name: 'latitude', type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'longitude', type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'maxDistance', type: Number }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)('range'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [distance_filter_params_dto_1.DistanceFilterParamsDto]),
    __metadata("design:returntype", Promise)
], VehiclesController.prototype, "getVehiclesPerArea", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: statistics_dto_1.VehicleStatistics,
        isArray: true,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'type',
        description: 'Identifier of the statistic',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)('statistics/:type'),
    __param(0, (0, common_1.Param)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VehiclesController.prototype, "findWeek", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: vehicles_schema_1.Vehicle,
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the Vehicle',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], VehiclesController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: vehicles_schema_1.Vehicle,
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the Vehicle',
    }),
    (0, swagger_1.ApiBody)({
        type: update_vehicles_dto_1.UpdateVehiclesDto,
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_vehicles_dto_1.UpdateVehiclesDto, Object]),
    __metadata("design:returntype", Promise)
], VehiclesController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the Vehicle',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VehiclesController.prototype, "remove", null);
VehiclesController = __decorate([
    (0, swagger_1.ApiTags)('vehicles'),
    (0, common_1.Controller)('vehicles'),
    __metadata("design:paramtypes", [vehicles_service_1.VehiclesService,
        socket_service_1.SocketService])
], VehiclesController);
exports.VehiclesController = VehiclesController;
//# sourceMappingURL=vehicles.controller.js.map