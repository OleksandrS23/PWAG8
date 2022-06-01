import { Model } from 'mongoose';
import { CreateRoteDto } from './dto/create-rote.dto';
import { UpdateRoteDto } from './dto/update-rote.dto';
import { Rote, Rote as RoteSch } from './schema/rote.schema';
import { UsersService } from './../users/users.service';
import { VehiclesService } from 'src/vehicles/vehicles.service';
import { FilterRoteDto } from './dto/filters-rote.dto';
export declare class RotesService {
    private roteModel;
    private readonly userService;
    private readonly vehicleService;
    constructor(roteModel: Model<RoteSch>, userService: UsersService, vehicleService: VehiclesService);
    create(createRotesDto: CreateRoteDto, user: any): Promise<Rote>;
    findAll(page: number, perPage: number, filterRote: FilterRoteDto, user: any): Promise<Omit<Omit<Rote & {
        _id: any;
    }, never>, never>[]>;
    findOne(id: string, user: any): Promise<Omit<Omit<Rote & {
        _id: any;
    }, never>, never>[]>;
    update(id: string, updateRoteDto: UpdateRoteDto, user: any): Promise<Rote>;
    remove(id: string, user: any): Promise<Rote & {
        _id: any;
    }>;
}
