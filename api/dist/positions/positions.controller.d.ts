import { PositionsService } from './positions.service';
import { CreatePositionDto } from './dto/create-position.dto';
import { Rote } from '../rotes/schema/rote.schema';
export declare class PositionsController {
    private readonly positionsService;
    constructor(positionsService: PositionsService);
    create(createPositionDto: CreatePositionDto, { user }: {
        user: any;
    }): Promise<Rote>;
    findAll(rote: string, { user }: {
        user: any;
    }): Promise<{
        rote: any;
        locations: any;
    }>;
}
