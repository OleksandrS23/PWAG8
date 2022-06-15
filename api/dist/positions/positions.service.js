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
exports.PositionsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const rotes_service_1 = require("../rotes/rotes.service");
const parse_object_id_pipe_1 = require("../utils/parse-object-id.pipe");
const position_schema_1 = require("./schemas/position.schema");
const areas_service_1 = require("../areas/areas.service");
const get_distance_between_points_1 = require("get-distance-between-points");
const update_rote_dto_1 = require("../rotes/dto/update-rote.dto");
const _ = require('lodash');
let PositionsService = class PositionsService {
    constructor(positionModel, roteService, areaService) {
        this.positionModel = positionModel;
        this.roteService = roteService;
        this.areaService = areaService;
    }
    async create(createPositionDto, user) {
        const parseObject = new parse_object_id_pipe_1.ParseObjectIdPipe();
        const r = await this.roteService.findOne(parseObject.transform(createPositionDto.rote), user);
        let cost = r.cost;
        let distance = r.distance;
        let duration = r.duration;
        let locationBefore = null;
        for (let i = 0; i < createPositionDto.location.length; i++) {
            if (i != 0) {
                let distanceBetween2Points = (0, get_distance_between_points_1.getDistanceBetweenPoints)(locationBefore.coordinates[0], locationBefore.coordinates[1], createPositionDto.location[i].coordinates[0], createPositionDto.location[i].coordinates[1]);
                distance += distanceBetween2Points;
            }
            locationBefore = createPositionDto.location[i];
            const a = await this.areaService.checkPointWithinArea(createPositionDto.location[i]);
            cost += a;
            duration++;
        }
        const createPosition = new this.positionModel(createPositionDto);
        await createPosition.save();
        const updateRote = new update_rote_dto_1.UpdateRoteDto();
        updateRote.cost = parseFloat(cost.toFixed(2));
        updateRote.distance = parseFloat(distance.toFixed(2));
        updateRote.duration = duration;
        updateRote.finish_flag = false;
        return await this.roteService.update(parseObject.transform(createPositionDto.rote), updateRote, user);
    }
    async findAllPositionsFromOneRote(rote, user) {
        const parseObject = new parse_object_id_pipe_1.ParseObjectIdPipe();
        const r = await this.roteService.findOne(parseObject.transform(rote), user);
        const p = await this.positionModel
            .find({
            rote: parseObject.transform(rote),
        }, '_id location timestamp')
            .exec();
        return {
            rote: r[0],
            locations: _.flattenDepth(p.map(function (obj) {
                return obj.location.map(function (cord) {
                    return {
                        timestamp: obj.timestamp,
                        point: cord.coordinates.map(function (xAndY) {
                            return xAndY;
                        }),
                    };
                });
            }), 1),
        };
    }
    async removePositionsFromOneRote(rote) {
        const parseObject = new parse_object_id_pipe_1.ParseObjectIdPipe();
        return await this.positionModel.deleteMany({
            rote: parseObject.transform(rote),
        });
    }
};
PositionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(position_schema_1.Position.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        rotes_service_1.RotesService,
        areas_service_1.AreaService])
], PositionsService);
exports.PositionsService = PositionsService;
//# sourceMappingURL=positions.service.js.map