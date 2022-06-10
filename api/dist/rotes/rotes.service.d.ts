import { Model } from 'mongoose';
import { CreateRoteDto } from './dto/create-rote.dto';
import { UpdateRoteDto } from './dto/update-rote.dto';
import { Rote, Rote as RoteSch } from './schema/rote.schema';
import { UsersService } from './../users/users.service';
import { VehiclesService } from 'src/vehicles/vehicles.service';
import { FilterRoteDto } from './dto/filters-rote.dto';
import { PositionsService } from 'src/positions/positions.service';
import { CreatePositionDto } from 'src/positions/dto/create-position.dto';
export declare class RotesService {
    private roteModel;
    private readonly vehicleService;
    private readonly userService;
    private readonly positionService;
    constructor(roteModel: Model<RoteSch>, vehicleService: VehiclesService, userService: UsersService, positionService: PositionsService);
    create(createRotesDto: CreateRoteDto, user: any): Promise<Rote>;
    findAll(page: number, perPage: number, filterRote: FilterRoteDto, user: any): Promise<Omit<Omit<Rote & {
        _id: any;
    }, never>, never>[]>;
    findOne(id: string, user: any): Promise<Rote & {
        _id: any;
    }>;
    closeRoute(id: string, user: any, position: CreatePositionDto): Promise<boolean>;
    update(id: string, updateRoteDto: UpdateRoteDto, user: any): Promise<Rote>;
    remove(id: string, user: any): Promise<Rote & {
        _id: any;
    }>;
}
