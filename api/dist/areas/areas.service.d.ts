import { Model } from 'mongoose';
import { CreateAreaDto } from './dto/create-area.dto';
import { Area } from './schemas/area.schema';
import { UpdateAreaDto } from './dto/update-area.dto';
export declare class AreaService {
    private areaModel;
    constructor(areaModel: Model<Area>);
    create(createAreaDto: CreateAreaDto): Promise<Area>;
    findAll(page: number, perPage: number): Promise<{
        results: (Area & {
            _id: any;
        })[];
    }>;
    findOne(id: string): Promise<Area & {
        _id: any;
    }>;
    update(id: string, updateAreaDto: UpdateAreaDto): Promise<Area>;
    remove(id: string): Promise<Area & {
        _id: any;
    }>;
}
