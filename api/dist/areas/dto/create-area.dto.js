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
exports.CreateAreaDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class Coordinate {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Coordinates of the Polygon',
        default: [[1, 2]],
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_transformer_1.Transform)(({ value }) => [parseFloat(value[0]), parseFloat(value[1])]),
    __metadata("design:type", Array)
], Coordinate.prototype, "coordinates", void 0);
class Polygon {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Coordinate Type',
        default: 'Polygon',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEnum)({ type: 'Polygon' }),
    __metadata("design:type", String)
], Polygon.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Coordinates of the Polygon',
        default: [[1, 2]],
    }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Array)
], Polygon.prototype, "coordinates", void 0);
class CreateAreaDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Area Name',
        default: 'Area Test',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateAreaDto.prototype, "name", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => parseFloat(value)),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CreateAreaDto.prototype, "price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Polygon Object',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Polygon)
], CreateAreaDto.prototype, "polygon", void 0);
exports.CreateAreaDto = CreateAreaDto;
//# sourceMappingURL=create-area.dto.js.map