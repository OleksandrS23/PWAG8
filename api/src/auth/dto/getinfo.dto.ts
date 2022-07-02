import { Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GetInfoDto {
  @ApiProperty({
    description: 'Id of the User in Mongo',
    default: 'a12ij31n',
  })
  _id: string;

  @ApiProperty({
    description: 'Type of User',
    default: 'Admin or User',
  })
  admin: string;

  @ApiProperty({
    description: 'Name of User',
    default: 'Test Name',
  })
  name: string;

  @ApiProperty({
    description: 'Email of User',
    default: 'test@test.com',
  })
  email: string;

  @ApiProperty({
    description: 'Birthday User',
    default: '20-01-1995',
  })
  date: Date;
}
