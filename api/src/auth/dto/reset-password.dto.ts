import { IsOptional, Length, Matches } from 'class-validator';

export class ResetPassword {
  @Matches(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
  email: string;
}
