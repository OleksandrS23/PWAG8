import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

class LocationObj {
  @ApiProperty({
    description: 'Timestamp',
    default: '2022-07-01T23:52:44.460Z',
  })
  @IsNotEmpty()
  timestamp: string;

  @ApiProperty({
    description: 'Coordinates',
    default: [1, 2],
  })
  @IsNotEmpty()
  coordinates: [number, number];
}

export class LocationsRoteDTO {
  @ApiProperty({
    description: 'Array of Locations',
    type: LocationObj,
    isArray: true,
  })
  @IsNotEmpty()
  location: Array<LocationObj>;
}
