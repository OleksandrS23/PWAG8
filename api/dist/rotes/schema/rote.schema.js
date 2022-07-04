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
exports.RoteSchema = exports.Rote = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("../../users/schemas/user.schema");
const vehicles_schema_1 = require("../../vehicles/schema/vehicles.schema");
let Rote = class Rote extends mongoose_2.Document {
};
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Year of the Route',
        type: Number,
        default: 2022,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Rote.prototype, "year", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Month of the Route',
        type: Number,
        default: 6,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Rote.prototype, "month", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Day of the Route',
        type: Number,
        default: 20,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Rote.prototype, "day", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Cost of the Route',
        type: Number,
        default: 0.5,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Rote.prototype, "cost", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Distance of the Route (in meters)',
        type: Number,
        default: 1000,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Rote.prototype, "distance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Duration of the Route (in seconds)',
        type: Number,
        default: 60,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Rote.prototype, "duration", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Finish Flag, indicates if the route is to closed or not.',
        type: Boolean,
        default: false,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Boolean)
], Rote.prototype, "finish_flag", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date when the route was closed.',
        type: Date,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], Rote.prototype, "finalDateRote", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date when the route was initiated.',
        type: Date,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], Rote.prototype, "initialDateRote", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique identifier of the model',
        type: user_schema_1.User,
    }),
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: user_schema_1.User.name,
    }),
    __metadata("design:type", user_schema_1.User)
], Rote.prototype, "user", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique identifier of the vehicle',
        type: vehicles_schema_1.Vehicle,
    }),
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: vehicles_schema_1.Vehicle.name,
    }),
    __metadata("design:type", vehicles_schema_1.Vehicle)
], Rote.prototype, "vehicle", void 0);
Rote = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Rote);
exports.Rote = Rote;
exports.RoteSchema = mongoose_1.SchemaFactory.createForClass(Rote);
exports.RoteSchema.index({ user: 1 });
exports.RoteSchema.index({ vehicle: 1 });
//# sourceMappingURL=rote.schema.js.map