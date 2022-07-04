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
import { CreateVehicleTypeDto } from './dto/create-vehicleType.dto';
import { UpdateVehicleTypeDto } from './dto/update-vehicleType.dto';
import { VehicleType } from './schema/vehicleType.schema';
import { UsersService } from '../users/users.service';
export declare class VehicleTypeService {
    private vehicleTypeModel;
    private readonly userService;
    constructor(vehicleTypeModel: Model<VehicleType>, userService: UsersService);
    create(createVehicleTypeDto: CreateVehicleTypeDto, user: any): Promise<VehicleType>;
    findAll(): Promise<(VehicleType & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    findOne(id: string): Promise<VehicleType>;
    update(id: string, updateVehicleTypeDto: UpdateVehicleTypeDto, user: any): Promise<VehicleType>;
    remove(id: string, user: any): Promise<VehicleType>;
}
