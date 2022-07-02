import { Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class TokenDto {
  @ApiProperty({
    description: 'Token',
    default: 'aosdnionwowi1noin2ineoandioasndksan',
  })
  token: string;
}
