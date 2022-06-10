import { CreatePositionDto } from './dto/create-position.dto';
import { Model } from 'mongoose';
import { RotesService } from 'src/rotes/rotes.service';
import { Position } from './schemas/position.schema';
import { AreaService } from 'src/areas/areas.service';
export declare class PositionsService {
    private positionModel;
    private readonly roteService;
    private readonly areaService;
    constructor(positionModel: Model<Position>, roteService: RotesService, areaService: AreaService);
    create(createPositionDto: CreatePositionDto, user: any): Promise<import("../rotes/schema/rote.schema").Rote>;
    findAllPositionsFromOneRote(rote: string, user: any): Promise<{
        rote: any;
        locations: number[][][];
    }>;
    removePositionsFromOneRote(rote: string): Promise<import("mongodb").DeleteResult>;
}
