import { RotesService } from './rotes.service';
import { CreateRoteDto } from './dto/create-rote.dto';
import { UpdateRoteDto } from './dto/update-rote.dto';
import { PaginationParamsDto } from 'src/utils/pagination/pagination-params.dto';
import { FilterRoteDto } from './dto/filters-rote.dto';
export declare class RotesController {
    private readonly rotesService;
    constructor(rotesService: RotesService);
    create(createRoteDto: CreateRoteDto): Promise<import("./schema/rote.schema").Rote>;
    findAll({ page, perPage }: PaginationParamsDto, filterRote: FilterRoteDto): Promise<{
        results: (import("./schema/rote.schema").Rote & {
            _id: any;
        })[];
    }>;
    findOne(id: string): Promise<import("./schema/rote.schema").Rote & {
        _id: any;
    }>;
    update(id: string, updateRoteDto: UpdateRoteDto): Promise<import("./schema/rote.schema").Rote>;
    remove(id: string): Promise<import("./schema/rote.schema").Rote & {
        _id: any;
    }>;
}
