import { IsOptional, Length, Matches } from 'class-validator';

export class UserLoginDto {
  @Matches(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
  email: string;

  @Length(6, 150)
  password: string;
}
