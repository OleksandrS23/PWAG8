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
let PositionsService = class PositionsService {
    constructor(positionModel, roteService) {
        this.positionModel = positionModel;
        this.roteService = roteService;
    }
    async create(createPositionDto) {
        const parseObject = new parse_object_id_pipe_1.ParseObjectIdPipe();
        const rote = this.roteService.findOne(parseObject.transform(createPositionDto.rote));
        if (rote) {
            return null;
        }
        const createPosition = new this.positionModel(createPositionDto);
        return createPosition.save();
    }
    async findAllPositionsFromOneRote(rote) {
        const parseObject = new parse_object_id_pipe_1.ParseObjectIdPipe();
        const r = this.roteService.findOne(parseObject.transform(rote));
        if (r) {
            return null;
        }
        return await this.positionModel.find({ rote: rote });
    }
    async removePositionsFromOneRote(rote) {
        const parseObject = new parse_object_id_pipe_1.ParseObjectIdPipe();
        const r = this.roteService.findOne(parseObject.transform(rote));
        if (r) {
            return null;
        }
        return await this.positionModel.deleteMany({ rote: rote });
    }
};
PositionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(position_schema_1.Position.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        rotes_service_1.RotesService])
], PositionsService);
exports.PositionsService = PositionsService;
//# sourceMappingURL=positions.service.js.map