import mongoose from 'mongoose';
import { Location } from '../../utils/location.schema';
export declare class CreateVehiclesDto {
    nQuadro: string;
    tipo: mongoose.Types.ObjectId;
    lastPosition: Location;
    estado: string;
}
