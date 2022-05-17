import { Length, Matches, Max} from 'class-validator';

export class CreateUserDto {
  
    @Matches(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
    email: string;
  
    @Length(4, 150)
    name: string;
  
    @Length(6, 150)
    password: string;
}

export class UserLoginDto {
  
    @Matches(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
    email: string;
  
    @Length(6, 150)
    password: string;
}