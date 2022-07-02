import { CreatePositionDto } from './dto/create-position.dto';
import { Model } from 'mongoose';
import { RotesService } from 'src/rotes/rotes.service';
import { Position } from './schemas/position.schema';
import { AreaService } from 'src/areas/areas.service';
import { UsersService } from 'src/users/users.service';
import { Rote } from 'src/rotes/schema/rote.schema';
export declare class PositionsService {
    private positionModel;
    private readonly roteService;
    private readonly areaService;
    private readonly userService;
    constructor(positionModel: Model<Position>, roteService: RotesService, areaService: AreaService, userService: UsersService);
    create(createPositionDto: CreatePositionDto, user: any): Promise<Rote>;
    findAllPositionsFromOneRote(rote: string, user: any): Promise<{
        rote: any;
        locations: any;
    }>;
    removePositionsFromOneRote(rote: string): Promise<import("mongodb").DeleteResult>;
    deletePositionsForARoute(route: string): Promise<import("mongodb").DeleteResult>;
}
