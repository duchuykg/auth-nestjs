import { IsEmail, IsNotEmpty } from 'class-validator';

export class LoginCommand 
{
    @IsEmail() 
    email: string;

    @IsNotEmpty() 
    password: string;
}
