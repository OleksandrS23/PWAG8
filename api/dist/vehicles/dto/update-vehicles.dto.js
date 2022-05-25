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
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const mongoose_1 = require("mongoose");
const position_schema_1 = require("../../positions/schemas/position.schema");
class UpdateVehiclesDto {
}
__decorate([
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateVehiclesDto.prototype, "taxa", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateVehiclesDto.prototype, "reservada", void 0);
__decorate([
    (0, class_validator_1.IsIn)(["Disponível", "Ocupada", "Avariada"]),
    __metadata("design:type", String)
], UpdateVehiclesDto.prototype, "estado", void 0);
__decorate([
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateVehiclesDto.prototype, "tempoReservada", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => new mongoose_1.default.Types.ObjectId(value)),
    __metadata("design:type", mongoose_1.default.Types.ObjectId)
], UpdateVehiclesDto.prototype, "utilizadorReserva", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    __metadata("design:type", position_schema_1.Position)
], UpdateVehiclesDto.prototype, "lastPosition", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_transformer_1.Transform)(({ value }) => new mongoose_1.default.Types.ObjectId(value)),
    __metadata("design:type", mongoose_1.default.Types.ObjectId)
], UpdateVehiclesDto.prototype, "tipo", void 0);
exports.UpdateVehiclesDto = UpdateVehiclesDto;
//# sourceMappingURL=update-vehicles.dto.js.map