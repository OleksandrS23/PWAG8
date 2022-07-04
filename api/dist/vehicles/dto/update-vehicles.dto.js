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
exports.UpdateVehiclesDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const location_schema_1 = require("../../utils/location.schema");
class UpdateVehiclesDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reserved State of the Vehicle',
        type: Boolean,
        default: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateVehiclesDto.prototype, "reservada", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'State of the Vehicle',
        type: String,
        default: 'Disponível',
    }),
    (0, class_validator_1.IsIn)(['Disponível', 'Ocupada', 'Avariada']),
    __metadata("design:type", String)
], UpdateVehiclesDto.prototype, "estado", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reserved Time of the Vehicle',
        type: String,
        default: '18-19-2022',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateVehiclesDto.prototype, "tempoReservada", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique identifier of the User which reserves the Vehicle',
        type: String,
        default: '62991d98f8fcf94e9c26513f',
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateVehiclesDto.prototype, "utilizadorReserva", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Last Position of the Vehicle',
        type: location_schema_1.Location,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)((t) => location_schema_1.Location),
    __metadata("design:type", location_schema_1.Location)
], UpdateVehiclesDto.prototype, "lastPosition", void 0);
exports.UpdateVehiclesDto = UpdateVehiclesDto;
//# sourceMappingURL=update-vehicles.dto.js.map