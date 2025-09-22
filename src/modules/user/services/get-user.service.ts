import { UserDto } from "../dtos/user.dto";
import { AuthDto } from "../dtos/auth.dto";
import { Inject, Injectable } from '@nestjs/common';
import { PaginatedDto } from "src/common/dtos/paginated.dto";
import { FilterUserCommand } from "../commands/filter-user.command";
import IGetUserService from "./contracts/get-user.service.interface";
import { FilterUserParams } from "../repositories/params/filter-user";
import type IUserRepository from "../repositories/user.repository.interface";
import { IUSER_REPOSITORY } from "../repositories/user.repository.interface";

@Injectable()
export class GetUserService implements IGetUserService
{
    constructor(
        @Inject(IUSER_REPOSITORY)
        private readonly userRepository: IUserRepository,
    ) {}

    public async getAll(command: FilterUserCommand): Promise<PaginatedDto<UserDto>>
    {
        const users = await this.userRepository.filter(
            FilterUserParams.createFromCommand(command)
        );

        return new PaginatedDto<UserDto>(
            users.getItems().map(user => UserDto.create(user)),
            users.getMeta()
        );
    }

    public async findByEmail(email: string): Promise<AuthDto | null>
    {
        const user = await this.userRepository.findByEmail(email);
        if (!user) return null;
        return AuthDto.create(user);
    }
}