import { VehiclesService } from './vehicles.service';
import { CreateVehiclesDto } from './dto/create-vehicles.dto';
import { UpdateVehiclesDto } from './dto/update-vehicles.dto';
import { DistanceFilterParamsDto } from './dto/distance-filter-params.dto';
import { PaginationParamsDto } from 'src/utils/pagination/pagination-params.dto';
import { SocketService } from 'src/websocket/socket.service';
export declare class VehiclesController {
    private readonly vehicleService;
    private readonly socket;
    constructor(vehicleService: VehiclesService, socket: SocketService);
    create(createVehicleDto: CreateVehiclesDto, { user }: {
        user: any;
    }): Promise<import("./schema/vehicles.schema").Vehicle>;
    findAll({ page, perPage, nQuadro }: PaginationParamsDto, { latitude, longitude, maxDistance }: DistanceFilterParamsDto): Promise<Omit<import("./schema/vehicles.schema").Vehicle & {
        _id: any;
    }, never>[]>;
    getVehiclesPerArea({ latitude, longitude, maxDistance }: DistanceFilterParamsDto): Promise<Omit<import("./schema/vehicles.schema").Vehicle & {
        _id: any;
    }, never>[]>;
    findWeek(type: string): Promise<any[]>;
    findOne(id: string): Promise<import("./schema/vehicles.schema").Vehicle>;
    update(id: string, updateVehicleDto: UpdateVehiclesDto, { user }: {
        user: any;
    }): Promise<import("./schema/vehicles.schema").Vehicle>;
    remove(id: string, { user }: {
        user: any;
    }): Promise<import("./schema/vehicles.schema").Vehicle>;
}
