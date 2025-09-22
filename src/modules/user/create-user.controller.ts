import type { Response } from 'express';
import JsonResponser from '../../common/utils/json-responser';
import { CreateUserCommand } from './commands/create-user.command';
import { ExceptionReporter } from '../../common/utils/exception-reporter';
import { Controller, Post, Body, Res, Inject, Injectable } from '@nestjs/common';
import { ICREATE_USER_SERVICE } from './services/contracts/create-user.service.interface';
import type ICreateUserService from './services/contracts/create-user.service.interface';

@Controller('users')
@Injectable()
export class CreateUserController
{
    constructor(
        @Inject(ICREATE_USER_SERVICE)
        private readonly createService: ICreateUserService,
    ) {}
    
    @Post()
    public async create(@Body() command: CreateUserCommand, @Res() res: Response)
    {
        try {
            const created = await this.createService.create(command);
            return JsonResponser.responseCreated(res, created);
        } catch (error) {
            return ExceptionReporter.reportError(res, error);
        }
    }
}