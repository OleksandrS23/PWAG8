import { Location } from '../../utils/location.schema';
export declare class UpdateVehiclesDto {
    reservada: boolean;
    estado: string;
    tempoReservada: number;
    utilizadorReserva: String;
    lastPosition: Location;
}
