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
/// <reference types="mongoose" />
/// <reference types="mongoose/types/inferschematype" />
import { VehiclesService } from './vehicles.service';
import { CreateVehiclesDto } from './dto/create-vehicles.dto';
import { UpdateVehiclesDto } from './dto/update-vehicles.dto';
import { DistanceFilterParamsDto } from './dto/distance-filter-params.dto';
import { PaginationParamsDto } from '../utils/pagination/pagination-params.dto';
import { SocketService } from '../websocket/socket.service';
import { Vehicle } from './schema/vehicles.schema';
export declare class VehiclesController {
    private readonly vehicleService;
    private readonly socket;
    constructor(vehicleService: VehiclesService, socket: SocketService);
    create(createVehicleDto: CreateVehiclesDto, { user }: {
        user: any;
    }): Promise<Vehicle>;
    findAll({ page, perPage, nQuadro }: PaginationParamsDto, { latitude, longitude, maxDistance }: DistanceFilterParamsDto): Promise<Omit<Vehicle & {
        _id: import("mongoose").Types.ObjectId;
    }, never>[]>;
    getVehiclesPerArea({ latitude, longitude, maxDistance }: DistanceFilterParamsDto): Promise<Omit<Vehicle & {
        _id: import("mongoose").Types.ObjectId;
    }, never>[]>;
    findWeek(type: string): Promise<any[]>;
    findOne(id: string): Promise<Vehicle>;
    update(id: string, updateVehicleDto: UpdateVehiclesDto, { user }: {
        user: any;
    }): Promise<Vehicle>;
    remove(id: string, { user }: {
        user: any;
    }): Promise<Vehicle>;
}
