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
exports.CreateVehiclesDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const mongoose_1 = require("mongoose");
const location_schema_1 = require("../../utils/location.schema");
class CreateVehiclesDto {
    constructor() {
        this.estado = 'Disponível';
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Visual Identifier of the Vehicle',
        type: String,
        default: 'ADF-12312',
    }),
    (0, class_validator_1.Length)(5, 20),
    __metadata("design:type", String)
], CreateVehiclesDto.prototype, "nQuadro", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vehicle Type Identifier',
        type: String,
        default: '62a26d0ab97bef4ae039946d',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_transformer_1.Transform)(({ value }) => new mongoose_1.default.Types.ObjectId(value)),
    __metadata("design:type", mongoose_1.default.Types.ObjectId)
], CreateVehiclesDto.prototype, "tipo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Last Position of the Vehicle',
        type: location_schema_1.Location,
    }),
    (0, class_transformer_1.Transform)(({ value }) => value || { type: 'Point', coordinates: [0, 0] }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)((t) => location_schema_1.Location),
    __metadata("design:type", location_schema_1.Location)
], CreateVehiclesDto.prototype, "lastPosition", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'State of the Vehicle',
        type: String,
        default: 'Disponível',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['Disponível', 'Ocupada', 'Avariada']),
    __metadata("design:type", String)
], CreateVehiclesDto.prototype, "estado", void 0);
exports.CreateVehiclesDto = CreateVehiclesDto;
//# sourceMappingURL=create-vehicles.dto.js.map