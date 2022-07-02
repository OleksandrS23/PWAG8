"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const users_module_1 = require("./users/users.module");
const mongoose_1 = require("@nestjs/mongoose");
const vehicleType_module_1 = require("./vehicleType/vehicleType.module");
const vehicles_module_1 = require("./vehicles/vehicles.module");
const auth_module_1 = require("./auth/auth.module");
const wallets_module_1 = require("./wallets/wallets.module");
const positions_module_1 = require("./positions/positions.module");
const rotes_module_1 = require("./rotes/rotes.module");
const aeras_module_1 = require("./areas/aeras.module");
require("dotenv/config");
const app_gateway_1 = require("./websocket/app.gateway");
const socket_module_1 = require("./websocket/socket.module");
const auth_guard_jwt_1 = require("./auth/auth-guard-jwt/auth-guard-jwt");
let AppModule = class AppModule {
};
AppModule = __decorate([
    (0, common_1.Module)({
        providers: [app_gateway_1.AppGateway, auth_guard_jwt_1.AuthGuardJWT],
        imports: [
            users_module_1.UsersModule,
            socket_module_1.SocketModule,
            vehicleType_module_1.VehicleTypeModule,
            vehicles_module_1.VehiclesModule,
            rotes_module_1.RotesModule,
            positions_module_1.PositionsModule,
            aeras_module_1.AreaModule,
            auth_module_1.AuthModule,
            wallets_module_1.WalletsModule,
            mongoose_1.MongooseModule.forRoot(process.env.CONNECTION_STRING),
        ],
    })
], AppModule);
exports.AppModule = AppModule;
//# sourceMappingURL=app.module.js.map