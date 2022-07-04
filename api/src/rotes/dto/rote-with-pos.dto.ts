import { ApiProperty } from '@nestjs/swagger';
import { Position } from '../../positions/schemas/position.schema';
import { User } from '../../users/schemas/user.schema';
import { Vehicle } from '../../vehicles/schema/vehicles.schema';

export class RouteWithPos {
  @ApiProperty({
    description: 'Year of the Route',
    type: Number,
    default: 2022,
  })
  year: number;

  @ApiProperty({
    description: 'Month of the Route',
    type: Number,
    default: 6,
  })
  month: number;

  @ApiProperty({
    description: 'Day of the Route',
    type: Number,
    default: 20,
  })
  day: number;

  @ApiProperty({
    description: 'Cost of the Route',
    type: Number,
    default: 0.5,
  })
  cost: number;

  @ApiProperty({
    description: 'Distance of the Route (in meters)',
    type: Number,
    default: 1000,
  })
  distance: number;

  @ApiProperty({
    description: 'Duration of the Route (in seconds)',
    type: Number,
    default: 60,
  })
  duration: number;

  @ApiProperty({
    description: 'Finish Flag, indicates if the route is to closed or not.',
    type: Boolean,
    default: false,
  })
  finish_flag: boolean;

  @ApiProperty({
    description: 'Date when the route was closed.',
    type: Date,
  })
  finalDateRote: Date;

  @ApiProperty({
    description: 'Date when the route was initiated.',
    type: Date,
  })
  initialDateRote: Date;

  //add the User Model
  @ApiProperty({
    description: 'Unique identifier of the model',
    type: User,
  })
  user: User;

  @ApiProperty({
    description: 'Unique identifier of the vehicle',
    type: Vehicle,
  })
  vehicle: Vehicle;

  @ApiProperty({
    description: 'Positions of the Route',
    type: Position,
    isArray: true,
  })
  positions: Array<Position>;
}
