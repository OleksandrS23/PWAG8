import { VehicleTypeService } from './vehicleType.service';
import { CreateVehicleTypeDto } from './dto/create-vehicleType.dto';
import { UpdateVehicleTypeDto } from './dto/update-vehicleType.dto';
export declare class VehicleTypeController {
    private readonly vehicleTypeService;
    constructor(vehicleTypeService: VehicleTypeService);
    create(createVehicleTypeDto: CreateVehicleTypeDto, { user }: {
        user: any;
    }): Promise<import("./schema/vehicleType.schema").VehicleType>;
    findAll(): Promise<(import("./schema/vehicleType.schema").VehicleType & {
        _id: any;
    })[]>;
    findOne(id: string): Promise<import("./schema/vehicleType.schema").VehicleType>;
    update(id: string, updateVehicleTypeDto: UpdateVehicleTypeDto, { user }: {
        user: any;
    }): Promise<import("./schema/vehicleType.schema").VehicleType>;
    remove(id: string, { user }: {
        user: any;
    }): Promise<import("./schema/vehicleType.schema").VehicleType>;
}
