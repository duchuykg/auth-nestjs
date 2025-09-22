import * as bcrypt from 'bcrypt';
import User from "../domain/user";
import { UserDto } from "../dtos/user.dto";
import { Inject, Injectable } from '@nestjs/common';
import { CreateUserCommand } from "../commands/create-user.command";
import ICreateUserService from "./contracts/create-user.service.interface";
import type IUserRepository from "../repositories/user.repository.interface";
import { IUSER_REPOSITORY } from "../repositories/user.repository.interface";


@Injectable()
export class CreateUserService implements ICreateUserService
{
    constructor(
        @Inject(IUSER_REPOSITORY)
        private readonly userRepository: IUserRepository,
    ) {}

    public async create(command: CreateUserCommand): Promise<UserDto>
    {
        const user = this.createFromCommand(command);

        const passwordHash = await bcrypt.hash(command.password, 10);
        user.setPasswordHash(passwordHash);

        const createdUser = await this.userRepository.create(user);
        return UserDto.create(createdUser);
    }


    private createFromCommand(command: CreateUserCommand): User 
    {
        return new User(
            undefined,
            command.name,
            command.username,
            command.email,
            command.password,            
            command.isAdmin ?? false,
            true,                     
            command.signature ?? null,
            command.aboutMe ?? null,
            command.phone ?? null,
            new Date(),               
            null                     
        );
    }
}
