import { PaginationParamsDto } from 'src/utils/pagination/pagination-params.dto';
import { AreaService } from './areas.service';
import { CreateAreaDto } from './dto/create-area.dto';
import { UpdateAreaDto } from './dto/update-area.dto';
export declare class AreaController {
    private readonly areaService;
    constructor(areaService: AreaService);
    create(createAreaDto: CreateAreaDto): Promise<import("./schemas/area.schema").Area>;
    findAll({ page, perPage }: PaginationParamsDto): Promise<{
        results: (import("./schemas/area.schema").Area & {
            _id: any;
        })[];
    }>;
    findOne(id: string): Promise<import("./schemas/area.schema").Area & {
        _id: any;
    }>;
    update(id: string, updateAreaDto: UpdateAreaDto): Promise<import("./schemas/area.schema").Area>;
    remove(id: string): Promise<import("./schemas/area.schema").Area & {
        _id: any;
    }>;
}
