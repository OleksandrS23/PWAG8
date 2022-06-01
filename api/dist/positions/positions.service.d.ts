import { CreatePositionDto } from './dto/create-position.dto';
import { Model } from 'mongoose';
import { RotesService } from 'src/rotes/rotes.service';
import { Position } from './schemas/position.schema';
export declare class PositionsService {
    private positionModel;
    private readonly roteService;
    constructor(positionModel: Model<Position>, roteService: RotesService);
    create(createPositionDto: CreatePositionDto, user: any): Promise<Position & {
        _id: any;
    }>;
    findAllPositionsFromOneRote(rote: string, user: any): Promise<{
        rote: any;
        locations: number[][][];
    }>;
    removePositionsFromOneRote(rote: string): Promise<import("mongodb").DeleteResult>;
}
