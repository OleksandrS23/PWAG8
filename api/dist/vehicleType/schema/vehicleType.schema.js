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
exports.VehicleTypeSchema = exports.VehicleType = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
const mongoose_2 = require("mongoose");
let VehicleType = class VehicleType extends mongoose_2.Document {
};
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vehicle Type Name',
        type: String,
        default: 'Bicicleta Simples',
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], VehicleType.prototype, "nome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vehicle Type Description',
        type: String,
        default: 'Bicicleta de 1 passageiro',
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], VehicleType.prototype, "descricao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vehicle Type Cost',
        type: Number,
        default: 0.5,
    }),
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], VehicleType.prototype, "valor", void 0);
VehicleType = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], VehicleType);
exports.VehicleType = VehicleType;
exports.VehicleTypeSchema = mongoose_1.SchemaFactory.createForClass(VehicleType);
exports.VehicleTypeSchema.index({ 'lastPosition.location': '2dsphere' });
//# sourceMappingURL=vehicleType.schema.js.map