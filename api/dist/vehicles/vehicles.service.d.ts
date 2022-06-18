import { Model } from 'mongoose';
import { CreateVehiclesDto } from './dto/create-vehicles.dto';
import { UpdateVehiclesDto } from './dto/update-vehicles.dto';
import { Vehicle } from './schema/vehicles.schema';
export declare class VehiclesService {
    private vehicleModel;
    constructor(vehicleModel: Model<Vehicle>);
    create(createVehicleDto: CreateVehiclesDto): Promise<Vehicle>;
    findAll(page: number, perPage: number, latitude?: number, longitude?: number, maxDistance?: number, nQuadro?: string): Promise<Omit<Vehicle & {
        _id: any;
    }, never>[]>;
    findOne(id: string): Promise<Vehicle>;
    update(id: string, updateVehicleDto: UpdateVehiclesDto): Promise<Vehicle>;
    remove(id: string): Promise<Vehicle>;
    getVehiclesPerRange(latitude: number, longitude: number, maxDistance: number): Promise<Omit<Vehicle & {
        _id: any;
    }, never>[]>;
}
