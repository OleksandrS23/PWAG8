import { RotesService } from './rotes.service';
import { CreateRoteDto } from './dto/create-rote.dto';
import { UpdateRoteDto } from './dto/update-rote.dto';
import { PaginationParamsDto } from 'src/utils/pagination/pagination-params.dto';
import { FilterRoteDto } from './dto/filters-rote.dto';
import { CreatePositionDto } from 'src/positions/dto/create-position.dto';
export declare class RotesController {
    private readonly rotesService;
    constructor(rotesService: RotesService);
    create(createRoteDto: CreateRoteDto, { user }: {
        user: any;
    }): Promise<import("./schema/rote.schema").Rote>;
    findAll({ page, perPage }: PaginationParamsDto, filterRote: FilterRoteDto, { user }: {
        user: any;
    }): Promise<Omit<Omit<import("./schema/rote.schema").Rote & {
        _id: any;
    }, never>, never>[]>;
    findWeek(type: string, { page }: PaginationParamsDto): Promise<any[]>;
    findOne(id: string, { user }: {
        user: any;
    }): Promise<any>;
    closeRoute(id: string, createPositionDto: CreatePositionDto, { pushNotificationToken }: {
        pushNotificationToken: any;
    }, { user }: {
        user: any;
    }): Promise<boolean>;
    update(id: string, updateRoteDto: UpdateRoteDto, { user }: {
        user: any;
    }): Promise<import("./schema/rote.schema").Rote>;
    remove(id: string, { user }: {
        user: any;
    }): Promise<import("./schema/rote.schema").Rote & {
        _id: any;
    }>;
}
