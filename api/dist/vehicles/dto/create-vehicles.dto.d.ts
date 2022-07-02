import mongoose from 'mongoose';
import { Location } from 'src/utils/location.schema';
export declare class CreateVehiclesDto {
    nQuadro: string;
    tipo: mongoose.Types.ObjectId;
    lastPosition: Location;
    estado: string;
}
