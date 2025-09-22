import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class RegisterCommand 
{
    @IsString()
    name: string;

    @IsString()
    username: string;
    
    @IsEmail() 
    email: string;

    @IsNotEmpty() @MinLength(6) 
    password: string;

    @IsOptional()
    @IsBoolean()
    isAdmin?: boolean = false;
}
