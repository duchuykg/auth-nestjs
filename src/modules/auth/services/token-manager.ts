import { JwtService } from '@nestjs/jwt';
import { Injectable } from '@nestjs/common';
import { TokenDto } from './dtos/token.dto';
import { ConfigService } from '@nestjs/config';
import ITokenManager from './contracts/token-manager.interface';
import { SignTokenCommand } from '../commands/sign-token.command';

@Injectable()
export class TokenManager implements ITokenManager
{
    constructor(
        private readonly jwt: JwtService,
        private readonly config: ConfigService,
    ) {}

    signAccessToken(command: SignTokenCommand): TokenDto
    {
        const token = this.jwt.sign(
            { 
                user: {
                    id: command.id,
                    email: command.email,
                },
            },
            {
                subject: command.id,
                secret: this.config.get('jwt.secret'),
                expiresIn: this.config.get('jwt.ttl'),
            },
        );

        return new TokenDto({ 
            accessToken: token,
            expiresIn: this.getExpirationDate(token),
        });
    }

    private getExpirationDate(token: string): string
    {
        const payload = this.jwt.decode(token) as { exp: number };
        return new Date(payload.exp * 1000).toISOString();
    }
}
