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
exports.PositionSchema = exports.Position = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
const mongoose_2 = require("mongoose");
const rote_schema_1 = require("../../rotes/schema/rote.schema");
const location_schema_1 = require("../../utils/location.schema");
let Position = class Position extends mongoose_2.Document {
};
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of Locations',
        type: location_schema_1.Location,
        isArray: true,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Array)
], Position.prototype, "location", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date of Locations inserted',
    }),
    (0, mongoose_1.Prop)({
        default: new Date(),
    }),
    __metadata("design:type", Date)
], Position.prototype, "timestamp", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique identifier of the Route',
        type: String,
    }),
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: rote_schema_1.Rote.name,
    }),
    __metadata("design:type", rote_schema_1.Rote)
], Position.prototype, "rote", void 0);
Position = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Position);
exports.Position = Position;
exports.PositionSchema = mongoose_1.SchemaFactory.createForClass(Position);
exports.PositionSchema.index({ rote: 1 });
//# sourceMappingURL=position.schema.js.map