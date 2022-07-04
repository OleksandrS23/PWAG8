import mongoose, { Model } from 'mongoose';
import { CreateRoteDto } from './dto/create-rote.dto';
import { UpdateRoteDto } from './dto/update-rote.dto';
import { Rote, Rote as RoteSch } from './schema/rote.schema';
import { UsersService } from './../users/users.service';
import { VehiclesService } from '../vehicles/vehicles.service';
import { FilterRoteDto } from './dto/filters-rote.dto';
import { PositionsService } from '../positions/positions.service';
import { CreatePositionDto } from '../positions/dto/create-position.dto';
export declare class RotesService {
    private roteModel;
    private readonly vehicleService;
    private readonly userService;
    private readonly positionService;
    constructor(roteModel: Model<RoteSch>, vehicleService: VehiclesService, userService: UsersService, positionService: PositionsService);
    create(createRotesDto: CreateRoteDto, user: any): Promise<Rote>;
    findWeek(page: number): Promise<any[]>;
    findVehicleType(page: number): Promise<any[]>;
    findAll(page: number, perPage: number, filterRote: FilterRoteDto, user: any): Promise<Omit<Omit<Rote & {
        _id: mongoose.Types.ObjectId;
    }, never>, never>[]>;
    findOne(id: string, user: any): Promise<any>;
    closeRoute(id: string, position: CreatePositionDto, user: any, pushNotificationToken: string): Promise<boolean>;
    update(id: string, updateRoteDto: UpdateRoteDto, user: any): Promise<Rote>;
    updateRouteForPosition(route: Rote): Promise<Rote>;
    remove(id: string, user: any): Promise<Rote & {
        _id: mongoose.Types.ObjectId;
    }>;
}
