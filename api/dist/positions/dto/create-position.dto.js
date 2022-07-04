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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePositionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const mongoose_1 = require("mongoose");
class Location {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Coordinate Type',
        default: 'Point',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEnum)({ type: 'Point' }),
    __metadata("design:type", String)
], Location.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Coordinates',
        default: [1, 2],
    }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Array)
], Location.prototype, "coordinates", void 0);
class CreatePositionDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of Locations',
        type: Location,
        isArray: true,
    }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Array)
], CreatePositionDto.prototype, "location", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique identifier of the Route',
        type: String,
        default: '62bf891f85752063a9cc1e17',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_transformer_1.Transform)(({ value }) => new mongoose_1.default.Types.ObjectId(value)),
    __metadata("design:type", mongoose_1.default.Types.ObjectId)
], CreatePositionDto.prototype, "rote", void 0);
exports.CreatePositionDto = CreatePositionDto;
//# sourceMappingURL=create-position.dto.js.map