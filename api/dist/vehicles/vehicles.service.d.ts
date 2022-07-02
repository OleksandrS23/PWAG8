import { Model } from 'mongoose';
import { CreateVehiclesDto } from './dto/create-vehicles.dto';
import { UpdateVehiclesDto } from './dto/update-vehicles.dto';
import { Vehicle } from './schema/vehicles.schema';
import { UsersService } from 'src/users/users.service';
import { SocketService } from 'src/websocket/socket.service';
export declare class VehiclesService {
    private vehicleModel;
    private readonly userService;
    private readonly socket;
    constructor(vehicleModel: Model<Vehicle>, userService: UsersService, socket: SocketService);
    create(createVehicleDto: CreateVehiclesDto, user: any): Promise<Vehicle>;
    findAll(page: number, perPage: number, latitude?: number, longitude?: number, maxDistance?: number, nQuadro?: string): Promise<Omit<Vehicle & {
        _id: any;
    }, never>[]>;
    findOne(id: string): Promise<Vehicle>;
    update(id: string, updateVehicleDto: UpdateVehiclesDto, user: any): Promise<Vehicle>;
    remove(id: string, user: any): Promise<Vehicle>;
    getVehiclesPerRange(latitude: number, longitude: number, maxDistance: number): Promise<Omit<Vehicle & {
        _id: any;
    }, never>[]>;
    findVehicleType(): Promise<any[]>;
    findVehicleStatus(): Promise<any[]>;
}
