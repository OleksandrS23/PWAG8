import { Model } from 'mongoose';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { Vehicle } from './schema/vehicle.schema';
export declare class VehicleService {
    private vehicleModel;
    constructor(vehicleModel: Model<Vehicle>);
    create(createVehicleDto: CreateVehicleDto): Promise<Vehicle>;
    findAll(page: number, perPage: number, latitude?: number, longitude?: number, maxDistance?: number): Promise<{
        results: (Vehicle & {
            _id: any;
        })[];
    }>;
    findOne(id: string): Promise<Vehicle>;
    update(id: string, updateVehicleDto: UpdateVehicleDto): Promise<Vehicle>;
    remove(id: string): Promise<Vehicle>;
}
