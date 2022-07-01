import { Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UserLoginDto {
  @ApiProperty({
    description: 'Account Email',
    default: 'test@test.com',
  })
  @Matches(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
  email: string;

  @ApiProperty({
    description: 'Account Password',
    default: '*******',
  })
  @Length(6, 150)
  password: string;
}
