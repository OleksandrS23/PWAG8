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
exports.AreaSchema = exports.Area = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
const mongoose_2 = require("mongoose");
class Coordinate {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Coordinates of the Polygon',
        default: [[1, 2]],
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Array)
], Coordinate.prototype, "coordinates", void 0);
class Polygon {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Coordinate Type',
        default: 'Polygon',
    }),
    (0, mongoose_1.Prop)({ enum: ['Polygon'] }),
    __metadata("design:type", String)
], Polygon.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Coordinates of the Polygon',
        default: [[1, 2]],
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Array)
], Polygon.prototype, "coordinates", void 0);
let Area = class Area extends mongoose_2.Document {
};
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Area Name',
        default: 'Area Test',
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Area.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Area price',
        default: 0.05,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Area.prototype, "price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Color of the Polygon',
        default: '#FFFFFF',
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Area.prototype, "color", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Polygon Information',
        default: Polygon,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Polygon)
], Area.prototype, "polygon", void 0);
Area = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Area);
exports.Area = Area;
exports.AreaSchema = mongoose_1.SchemaFactory.createForClass(Area);
//# sourceMappingURL=area.schema.js.map