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
exports.VehicleSchema = exports.Vehicle = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const location_schema_1 = require("../../utils/location.schema");
const user_schema_1 = require("../../users/schemas/user.schema");
const vehicleType_schema_1 = require("../../vehicleType/schema/vehicleType.schema");
const swagger_1 = require("@nestjs/swagger");
let Vehicle = class Vehicle extends mongoose_2.Document {
    constructor() {
        super(...arguments);
        this.estado = 'Disponível';
    }
};
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Visual Identifier of the Vehicle',
        type: String,
        default: 'ADF-12312',
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Vehicle.prototype, "nQuadro", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vehicle Type Identifier',
        type: vehicleType_schema_1.VehicleType,
    }),
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: vehicleType_schema_1.VehicleType.name,
    }),
    __metadata("design:type", vehicleType_schema_1.VehicleType)
], Vehicle.prototype, "tipo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reserved State of the Vehicle',
        type: Boolean,
        default: false,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Boolean)
], Vehicle.prototype, "reservada", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'State of the Vehicle',
        type: String,
        default: 'Disponível',
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Vehicle.prototype, "estado", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reserved Time of the Vehicle',
        type: String,
        default: '18-19-2022',
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Vehicle.prototype, "tempoReservada", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique identifier of the User which reserves the Vehicle',
        type: user_schema_1.User,
    }),
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: user_schema_1.User.name,
    }),
    __metadata("design:type", user_schema_1.User)
], Vehicle.prototype, "utilizadorReserva", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Last Position of the Vehicle',
        type: location_schema_1.Location,
    }),
    (0, mongoose_1.Prop)({
        type: location_schema_1.Location,
    }),
    __metadata("design:type", location_schema_1.Location)
], Vehicle.prototype, "lastPosition", void 0);
Vehicle = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Vehicle);
exports.Vehicle = Vehicle;
exports.VehicleSchema = mongoose_1.SchemaFactory.createForClass(Vehicle);
exports.VehicleSchema.index({ lastPosition: '2dsphere' });
//# sourceMappingURL=vehicles.schema.js.map