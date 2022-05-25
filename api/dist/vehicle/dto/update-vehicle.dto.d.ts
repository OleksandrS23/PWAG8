import { Position } from 'src/positions/schemas/position.schema';
export declare class UpdateVehicleDto {
    taxa: number;
    reservada: boolean;
    estado: string;
    tempoReservada: number;
    utilizadorReserva: string;
    lastPosition: Position;
}
