import { PositionsService } from './positions.service';
import { CreatePositionDto } from './dto/create-position.dto';
export declare class PositionsController {
    private readonly positionsService;
    constructor(positionsService: PositionsService);
    create(createPositionDto: CreatePositionDto, { user }: {
        user: any;
    }): Promise<import("../rotes/schema/rote.schema").Rote>;
    findAll(rote: string, { user }: {
        user: any;
    }): Promise<{
        rote: any;
        locations: number[][][];
    }>;
}
