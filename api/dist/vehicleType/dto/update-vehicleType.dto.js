"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateVehicleTypeDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_vehicleType_dto_1 = require("./create-vehicleType.dto");
class UpdateVehicleTypeDto extends (0, mapped_types_1.PartialType)(create_vehicleType_dto_1.CreateVehicleTypeDto) {
}
exports.UpdateVehicleTypeDto = UpdateVehicleTypeDto;
//# sourceMappingURL=update-vehicleType.dto.js.map