import { PositionsService } from './positions.service';
import { CreatePositionDto } from './dto/create-position.dto';
export declare class PositionsController {
    private readonly positionsService;
    constructor(positionsService: PositionsService);
    create(createPositionDto: CreatePositionDto, { user }: {
        user: any;
    }): Promise<import("./schemas/position.schema").Position & {
        _id: any;
    }>;
    findAll(rote: string, { user }: {
        user: any;
    }): Promise<{
        rote: Omit<Omit<import("../rotes/schema/rote.schema").Rote & {
            _id: any;
        }, never>, never>;
        locations: number[][][];
    }>;
}
