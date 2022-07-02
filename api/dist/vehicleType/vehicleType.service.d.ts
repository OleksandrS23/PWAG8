import { Model } from 'mongoose';
import { CreateVehicleTypeDto } from './dto/create-vehicleType.dto';
import { UpdateVehicleTypeDto } from './dto/update-vehicleType.dto';
import { VehicleType } from './schema/vehicleType.schema';
import { UsersService } from 'src/users/users.service';
export declare class VehicleTypeService {
    private vehicleTypeModel;
    private readonly userService;
    constructor(vehicleTypeModel: Model<VehicleType>, userService: UsersService);
    create(createVehicleTypeDto: CreateVehicleTypeDto, user: any): Promise<VehicleType>;
    findAll(): Promise<(VehicleType & {
        _id: any;
    })[]>;
    findOne(id: string): Promise<VehicleType>;
    update(id: string, updateVehicleTypeDto: UpdateVehicleTypeDto, user: any): Promise<VehicleType>;
    remove(id: string, user: any): Promise<VehicleType>;
}
