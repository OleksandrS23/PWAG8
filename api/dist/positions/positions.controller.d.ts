import { PositionsService } from './positions.service';
import { CreatePositionDto } from './dto/create-position.dto';
export declare class PositionsController {
    private readonly positionsService;
    constructor(positionsService: PositionsService);
    create(createPositionDto: CreatePositionDto): Promise<import("./schemas/position.schema").Position & {
        _id: any;
    }>;
    findAll(rote: string): Promise<(import("./schemas/position.schema").Position & {
        _id: any;
    })[]>;
    remove(rote: string): Promise<import("mongodb").DeleteResult>;
}
