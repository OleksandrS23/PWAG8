import { ObjectId } from 'mongoose';
import { Position } from 'src/positions/entities/position.entity';

export class Rote {
  year: number;
  month: number;
  day: number;
  cost: number;
  distance: number;
  duration: number;
  finish_flag: boolean;
  finalDateRote: Date;
  initialDateRote: Date;
  user: string;
  vehicle: string;
}
