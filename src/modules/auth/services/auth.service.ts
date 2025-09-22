import { TokenDto } from './dtos/token.dto';
import { CreateUserCommand } from 'src/modules/user';
import { LoginCommand } from '../commands/login.command';
import { RegisterCommand } from '../commands/register.command';
import { SignTokenCommand } from '../commands/sign-token.command';
import IAuthService from './contracts/auth.service.interface';
import { ITOKEN_MANAGER } from './contracts/token-manager.interface';
import type ITokenManager from './contracts/token-manager.interface';
import { IHASHER_MANAGER } from './contracts/hasher-manager.interface';
import type IHasherManager from './contracts/hasher-manager.interface';
import { Inject, Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import type IGetUserService from 'src/modules/user/services/contracts/get-user.service.interface';
import { IGET_USER_SERVICE } from 'src/modules/user/services/contracts/get-user.service.interface';
import type ICreateUserService from 'src/modules/user/services/contracts/create-user.service.interface';
import { ICREATE_USER_SERVICE } from 'src/modules/user/services/contracts/create-user.service.interface';

@Injectable()
export class AuthService implements IAuthService
{
    constructor(
        @Inject(ITOKEN_MANAGER) private readonly tokens: ITokenManager,
        @Inject(IHASHER_MANAGER) private readonly hasher: IHasherManager,
        @Inject(IGET_USER_SERVICE) private readonly userQuery: IGetUserService,
        @Inject(ICREATE_USER_SERVICE) private readonly userCommand: ICreateUserService,
    ) {}

    async register(command: RegisterCommand) 
    {
        const existed = await this.userQuery.findByEmail(command.email); 

        if (existed) throw new ConflictException('Email existed');

        const created = await this.userCommand.create(
            this.createCreateUserCommand(command)
        );

        return this.tokens.signAccessToken(
            this.createSignTokenCommand(created.id, created.email)
        );
    }

    private createCreateUserCommand(command: RegisterCommand): CreateUserCommand 
    {
        return new CreateUserCommand({
            email: command.email,
            password: command.password,
            name: command.name,
            username: command.username,
            isAdmin: command.isAdmin,
        });
    }

    async login(input: LoginCommand): Promise<TokenDto> 
    {
        const user = await this.userQuery.findByEmail(input.email);

        if (!user || !user.passwordHash) {
            throw new UnauthorizedException('Email or password is incorrect');
        }

        const isMatch = await this.hasher.compare(input.password, user.passwordHash);
        if (!isMatch) throw new UnauthorizedException('Email or password is incorrect');

        return this.tokens.signAccessToken(
            this.createSignTokenCommand(user.id, user.email)
        );
    }

    private createSignTokenCommand(userId: string, email: string) : SignTokenCommand
    {
        return new SignTokenCommand({
            id: userId, 
            email 
        });
    }
}
