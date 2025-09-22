import { IsString, IsEmail } from 'class-validator';

export class SignTokenCommand 
{
    @IsString()
    id: string;

    @IsEmail()
    email: string;

    constructor(partial: Partial<SignTokenCommand>) {
        Object.assign(this, partial);
    }
}