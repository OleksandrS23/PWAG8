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
exports.VehicleTypeController = void 0;
const common_1 = require("@nestjs/common");
const vehicleType_service_1 = require("./vehicleType.service");
const create_vehicleType_dto_1 = require("./dto/create-vehicleType.dto");
const update_vehicleType_dto_1 = require("./dto/update-vehicleType.dto");
const parse_object_id_pipe_1 = require("../utils/parse-object-id.pipe");
const passport_1 = require("@nestjs/passport");
const swagger_1 = require("@nestjs/swagger");
const vehicleType_schema_1 = require("./schema/vehicleType.schema");
let VehicleTypeController = class VehicleTypeController {
    constructor(vehicleTypeService) {
        this.vehicleTypeService = vehicleTypeService;
    }
    async create(createVehicleTypeDto, { user }) {
        return this.vehicleTypeService.create(createVehicleTypeDto, user);
    }
    async findAll() {
        return this.vehicleTypeService.findAll();
    }
    async findOne(id) {
        return this.vehicleTypeService.findOne(id);
    }
    async update(id, updateVehicleTypeDto, { user }) {
        return this.vehicleTypeService.update(id, updateVehicleTypeDto, user);
    }
    async remove(id, { user }) {
        return this.vehicleTypeService.remove(id, user);
    }
};
__decorate([
    (0, swagger_1.ApiCreatedResponse)({
        description: 'Created',
        type: vehicleType_schema_1.VehicleType,
        isArray: false,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiBody)({
        type: create_vehicleType_dto_1.CreateVehicleTypeDto,
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_vehicleType_dto_1.CreateVehicleTypeDto, Object]),
    __metadata("design:returntype", Promise)
], VehicleTypeController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: vehicleType_schema_1.VehicleType,
        isArray: true,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VehicleTypeController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: vehicleType_schema_1.VehicleType,
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the Vehicle Type',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], VehicleTypeController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: vehicleType_schema_1.VehicleType,
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the Vehicle Type',
    }),
    (0, swagger_1.ApiBody)({
        type: create_vehicleType_dto_1.CreateVehicleTypeDto,
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_vehicleType_dto_1.UpdateVehicleTypeDto, Object]),
    __metadata("design:returntype", Promise)
], VehicleTypeController.prototype, "update", null);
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
        description: 'Unique identifier of the Vehicle Type',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VehicleTypeController.prototype, "remove", null);
VehicleTypeController = __decorate([
    (0, swagger_1.ApiTags)('vehicleType'),
    (0, common_1.Controller)('vehicleType'),
    __metadata("design:paramtypes", [vehicleType_service_1.VehicleTypeService])
], VehicleTypeController);
exports.VehicleTypeController = VehicleTypeController;
//# sourceMappingURL=vehicleType.controller.js.map