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
exports.RotesController = void 0;
const common_1 = require("@nestjs/common");
const rotes_service_1 = require("./rotes.service");
const create_rote_dto_1 = require("./dto/create-rote.dto");
const update_rote_dto_1 = require("./dto/update-rote.dto");
const parse_object_id_pipe_1 = require("../utils/parse-object-id.pipe");
const pagination_params_dto_1 = require("../utils/pagination/pagination-params.dto");
const filters_rote_dto_1 = require("./dto/filters-rote.dto");
const create_position_dto_1 = require("../positions/dto/create-position.dto");
const passport_1 = require("@nestjs/passport");
const swagger_1 = require("@nestjs/swagger");
const rote_schema_1 = require("./schema/rote.schema");
const statistics_dto_1 = require("./dto/statistics.dto");
const rote_with_pos_dto_1 = require("./dto/rote-with-pos.dto");
let RotesController = class RotesController {
    constructor(rotesService) {
        this.rotesService = rotesService;
    }
    create(createRoteDto, { user }) {
        return this.rotesService.create(createRoteDto, user);
    }
    findAll({ page, perPage }, filterRote, { user }) {
        return this.rotesService.findAll(page, perPage, filterRote, user);
    }
    findWeek(type, { page }) {
        switch (type) {
            case 'week':
                return this.rotesService.findWeek(page);
            case 'vehicleType':
                return this.rotesService.findVehicleType(page);
            default:
                throw new common_1.NotFoundException();
        }
    }
    findOne(id, { user }) {
        return this.rotesService.findOne(id, user);
    }
    closeRoute(id, createPositionDto, { pushNotificationToken }, { user }) {
        return this.rotesService.closeRoute(id, createPositionDto, user, pushNotificationToken);
    }
    update(id, updateRoteDto, { user }) {
        return this.rotesService.update(id, updateRoteDto, user);
    }
    remove(id, { user }) {
        return this.rotesService.remove(id, user);
    }
};
__decorate([
    (0, swagger_1.ApiCreatedResponse)({
        description: 'Created',
        type: rote_schema_1.Rote,
        isArray: false,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiBody)({
        type: create_rote_dto_1.CreateRoteDto,
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_rote_dto_1.CreateRoteDto, Object]),
    __metadata("design:returntype", void 0)
], RotesController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: rote_schema_1.Rote,
        isArray: true,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiQuery)({ name: 'page', type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'perPage', type: Number }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pagination_params_dto_1.PaginationParamsDto,
        filters_rote_dto_1.FilterRoteDto, Object]),
    __metadata("design:returntype", void 0)
], RotesController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: statistics_dto_1.WeekStatistics,
        isArray: true,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiQuery)({ name: 'page', type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'perPage', type: Number }),
    (0, swagger_1.ApiParam)({
        name: 'type',
        description: 'Identifier of the statistic',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)('statistics/:type'),
    __param(0, (0, common_1.Param)('type')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, pagination_params_dto_1.PaginationParamsDto]),
    __metadata("design:returntype", void 0)
], RotesController.prototype, "findWeek", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: rote_with_pos_dto_1.RouteWithPos,
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the Route',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], RotesController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'Ok',
        type: rote_schema_1.Rote,
        isArray: false,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiBody)({
        type: create_position_dto_1.CreatePositionDto,
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Put)(':id/close'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_position_dto_1.CreatePositionDto, Object, Object]),
    __metadata("design:returntype", void 0)
], RotesController.prototype, "closeRoute", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: rote_schema_1.Rote,
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the Route',
    }),
    (0, swagger_1.ApiBody)({
        type: update_rote_dto_1.UpdateRoteDto,
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_rote_dto_1.UpdateRoteDto, Object]),
    __metadata("design:returntype", void 0)
], RotesController.prototype, "update", null);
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
        description: 'Unique identifier of the Route',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], RotesController.prototype, "remove", null);
RotesController = __decorate([
    (0, swagger_1.ApiTags)('routes'),
    (0, common_1.Controller)('rotes'),
    __metadata("design:paramtypes", [rotes_service_1.RotesService])
], RotesController);
exports.RotesController = RotesController;
//# sourceMappingURL=rotes.controller.js.map