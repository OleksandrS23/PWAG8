/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/inferschematype" />
import { Model } from 'mongoose';
import { CreateVehiclesDto } from './dto/create-vehicles.dto';
import { UpdateVehiclesDto } from './dto/update-vehicles.dto';
import { Vehicle } from './schema/vehicles.schema';
import { UsersService } from '../users/users.service';
import { SocketService } from '../websocket/socket.service';
export declare class VehiclesService {
    private vehicleModel;
    private readonly userService;
    private readonly socket;
    constructor(vehicleModel: Model<Vehicle>, userService: UsersService, socket: SocketService);
    create(createVehicleDto: CreateVehiclesDto, user: any): Promise<Vehicle>;
    findAll(page: number, perPage: number, latitude?: number, longitude?: number, maxDistance?: number, nQuadro?: string): Promise<Omit<Vehicle & {
        _id: import("mongoose").Types.ObjectId;
    }, never>[]>;
    findOne(id: string): Promise<Vehicle>;
    update(id: string, updateVehicleDto: UpdateVehiclesDto, user: any): Promise<Vehicle>;
    remove(id: string, user: any): Promise<Vehicle>;
    getVehiclesPerRange(latitude: number, longitude: number, maxDistance: number): Promise<Omit<Vehicle & {
        _id: import("mongoose").Types.ObjectId;
    }, never>[]>;
    findVehicleType(): Promise<any[]>;
    findVehicleStatus(): Promise<any[]>;
}
