import { Model } from 'mongoose';
import { CreateVehicleTypeDto } from './dto/create-vehicleType.dto';
import { UpdateVehicleTypeDto } from './dto/update-vehicleType.dto';
import { VehicleType } from './schema/vehicleType.schema';
export declare class VehicleTypeService {
    private vehicleTypeModel;
    constructor(vehicleTypeModel: Model<VehicleType>);
    create(createVehicleTypeDto: CreateVehicleTypeDto): Promise<VehicleType>;
    findAll(): Promise<(VehicleType & {
        _id: any;
    })[]>;
    findOne(id: string): Promise<VehicleType>;
    update(id: string, updateVehicleTypeDto: UpdateVehicleTypeDto): Promise<VehicleType>;
    remove(id: string): Promise<VehicleType>;
}
