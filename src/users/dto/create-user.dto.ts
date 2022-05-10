import { IsPositive, Length, Matches, Max} from 'class-validator';

export class CreateUserDto {
  
    @Matches(/^[a-zA-Z0-9.! #$%&'*+/=? ^_`{|}~-]+@[a-zA-Z0-9-]+(?:\. [a-zA-Z0-9-]+)*$/i)
    email: string;
  
    @Length(4, 150)
    name: string;
  
    @Length(6, 150)
    password: string;
}
