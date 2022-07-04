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
exports.AreaController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const pagination_params_dto_1 = require("../utils/pagination/pagination-params.dto");
const parse_object_id_pipe_1 = require("../utils/parse-object-id.pipe");
const areas_service_1 = require("./areas.service");
const create_area_dto_1 = require("./dto/create-area.dto");
const update_area_dto_1 = require("./dto/update-area.dto");
const swagger_1 = require("@nestjs/swagger");
const area_schema_1 = require("./schemas/area.schema");
let AreaController = class AreaController {
    constructor(areaService) {
        this.areaService = areaService;
    }
    create(createAreaDto) {
        return this.areaService.create(createAreaDto);
    }
    findAll({ page, perPage, nQuadro }) {
        return this.areaService.findAll(page, perPage, nQuadro);
    }
    findOne(id) {
        return this.areaService.findOne(id);
    }
    update(id, updateAreaDto) {
        return this.areaService.update(id, updateAreaDto);
    }
    remove(id) {
        return this.areaService.remove(id);
    }
};
__decorate([
    (0, swagger_1.ApiCreatedResponse)({
        description: 'Created',
        type: area_schema_1.Area,
        isArray: false,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiBody)({
        type: create_area_dto_1.CreateAreaDto,
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_area_dto_1.CreateAreaDto]),
    __metadata("design:returntype", void 0)
], AreaController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: area_schema_1.Area,
        isArray: true,
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiQuery)({ name: 'page', type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'perPage', type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'nQuadro', type: String }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pagination_params_dto_1.PaginationParamsDto]),
    __metadata("design:returntype", void 0)
], AreaController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: area_schema_1.Area,
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the Area',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AreaController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'OK',
        type: area_schema_1.Area,
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found',
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Unique identifier of the Area',
    }),
    (0, swagger_1.ApiBody)({
        type: update_area_dto_1.UpdateAreaDto,
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_area_dto_1.UpdateAreaDto]),
    __metadata("design:returntype", void 0)
], AreaController.prototype, "update", null);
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
        description: 'Unique identifier of the Area',
    }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('firebase-jwt')),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', parse_object_id_pipe_1.ParseObjectIdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AreaController.prototype, "remove", null);
AreaController = __decorate([
    (0, swagger_1.ApiTags)('areas'),
    (0, common_1.Controller)('areas'),
    __metadata("design:paramtypes", [areas_service_1.AreaService])
], AreaController);
exports.AreaController = AreaController;
//# sourceMappingURL=areas.controller.js.map