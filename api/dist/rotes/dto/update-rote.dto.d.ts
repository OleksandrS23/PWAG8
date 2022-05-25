import { CreateRoteDto } from './create-rote.dto';
declare const UpdateRoteDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreateRoteDto>>;
export declare class UpdateRoteDto extends UpdateRoteDto_base {
    cost: number;
    distance: number;
    duration: number;
    finish_flag: boolean;
}
export {};
