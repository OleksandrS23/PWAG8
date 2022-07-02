import { ApiProperty } from '@nestjs/swagger';
import { Length, Matches } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    description: 'Email of the User',
    type: String,
    default: 'test@test.com',
  })
  @Matches(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
  email: string;

  @ApiProperty({
    description: 'Name User',
    type: String,
    default: 'User Name',
  })
  @Length(4, 150)
  name: string;

  @ApiProperty({
    description: 'Birthday Date',
    type: String,
    default: '1995-05-28',
  })
  @Length(0, 150)
  date: string;

  @ApiProperty({
    description: 'Password',
    type: String,
    default: 'XYZ',
  })
  @Length(6, 150)
  password: string;

  @ApiProperty({
    description: 'Unique identifier of the User in Firebase',
    type: String,
    default: 'asdawer212343fqe',
  })
  myHash?: string;
}
