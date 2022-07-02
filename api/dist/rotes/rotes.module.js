"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RotesModule = void 0;
const common_1 = require("@nestjs/common");
const rotes_service_1 = require("./rotes.service");
const rotes_controller_1 = require("./rotes.controller");
const rote_schema_1 = require("./schema/rote.schema");
const mongoose_1 = require("@nestjs/mongoose");
const users_module_1 = require("../users/users.module");
const vehicles_module_1 = require("../vehicles/vehicles.module");
const positions_module_1 = require("../positions/positions.module");
let RotesModule = class RotesModule {
};
RotesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: rote_schema_1.Rote.name, schema: rote_schema_1.RoteSchema }]),
            users_module_1.UsersModule,
            (0, common_1.forwardRef)(() => vehicles_module_1.VehiclesModule),
            (0, common_1.forwardRef)(() => positions_module_1.PositionsModule),
        ],
        controllers: [rotes_controller_1.RotesController],
        providers: [rotes_service_1.RotesService],
        exports: [rotes_service_1.RotesService],
    })
], RotesModule);
exports.RotesModule = RotesModule;
//# sourceMappingURL=rotes.module.js.map