import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';
import { VehicleType } from '../../vehicleType/schema/vehicleType.schema';

export class WeekStatistics {
  @ApiProperty({
    description: 'Date of total trips',
    default: '2022-07-01',
    type: String,
  })
  @IsOptional()
  _id: string;

  @ApiProperty({
    description: 'Total Of Trips',
    default: 1,
    type: Number,
  })
  @IsOptional()
  totalTrips: number;
}

class VehStac {
  @ApiProperty({
    description: 'Statistics Day',
    default: '2022-07-01',
    type: String,
  })
  @IsOptional()
  day: String;

  @ApiProperty({
    description: 'Vehicle Type',
    type: String,
  })
  @IsOptional()
  vehicleType: VehicleType;
}

export class VehicleStatistics {
  @ApiProperty({
    description: 'Vehicle Statistics Object',
    type: String,
  })
  @IsOptional()
  _id: VehStac;

  @ApiProperty({
    description: 'Total Of Trips',
    default: 1,
    type: Number,
  })
  @IsOptional()
  total: number;
}
