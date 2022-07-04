/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose" />
/// <reference types="mongoose/types/inferschematype" />
import { RotesService } from './rotes.service';
import { CreateRoteDto } from './dto/create-rote.dto';
import { UpdateRoteDto } from './dto/update-rote.dto';
import { PaginationParamsDto } from '../utils/pagination/pagination-params.dto';
import { FilterRoteDto } from './dto/filters-rote.dto';
import { CreatePositionDto } from '../positions/dto/create-position.dto';
import { Rote } from './schema/rote.schema';
export declare class RotesController {
    private readonly rotesService;
    constructor(rotesService: RotesService);
    create(createRoteDto: CreateRoteDto, { user }: {
        user: any;
    }): Promise<Rote>;
    findAll({ page, perPage }: PaginationParamsDto, filterRote: FilterRoteDto, { user }: {
        user: any;
    }): Promise<Omit<Omit<Rote & {
        _id: import("mongoose").Types.ObjectId;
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
    }): Promise<Rote>;
    remove(id: string, { user }: {
        user: any;
    }): Promise<Rote & {
        _id: import("mongoose").Types.ObjectId;
    }>;
}
