export class TokenDto 
{
    accessToken: string;
    expiresIn: string;

    constructor(partial: Partial<TokenDto>) 
    {
        Object.assign(this, partial);
    }
}
