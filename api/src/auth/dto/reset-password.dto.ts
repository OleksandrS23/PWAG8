import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, Length, Matches } from 'class-validator';

export class ResetPassword {
  @ApiProperty({
    description: 'Account Email',
    default: 'test@test.com',
  })
  @Matches(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
  email: string;
}
