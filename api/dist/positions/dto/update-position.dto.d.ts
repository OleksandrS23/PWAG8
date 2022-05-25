import mongoose from 'mongoose';
import { CreatePositionDto } from './create-position.dto';
declare class Location {
    type: string;
    coordinates: [number, number];
}
declare const UpdatePositionDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreatePositionDto>>;
export declare class UpdatePositionDto extends UpdatePositionDto_base {
    location: Array<Location>;
    user: mongoose.Types.ObjectId;
}
export {};
