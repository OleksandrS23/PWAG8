import { VehicleService } from './vehicle.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { DistanceFilterParamsDto } from './dto/distance-filter-params.dto';
import { PaginationParamsDto } from 'src/utils/pagination/pagination-params.dto';
export declare class VehicleController {
    private readonly vehicleService;
    constructor(vehicleService: VehicleService);
    create(createVehicleDto: CreateVehicleDto): Promise<Vehicle>;
    findAll({ page, perPage }: PaginationParamsDto, { latitude, longitude, maxDistance }: DistanceFilterParamsDto): Promise<{
        results: any[];
    }>;
    findOne(id: string): Promise<Vehicle>;
    update(id: string, updateVehicleDto: UpdateVehicleDto): Promise<Vehicle>;
    remove(id: string): Promise<Vehicle>;
}
