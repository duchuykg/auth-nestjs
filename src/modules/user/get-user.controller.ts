import type { Response } from 'express';
import JsonResponser from '../../common/utils/json-responser';
import { Controller, Get, Res, Inject, Injectable, Query } from '@nestjs/common';
import { ExceptionReporter } from '../../common/utils/exception-reporter';
import type IGetUserService from "src/modules/user/services/contracts/get-user.service.interface";
import { IGET_USER_SERVICE } from 'src/modules/user/services/contracts/get-user.service.interface';
import { FilterUserCommand } from './commands/filter-user.command';

@Controller('users')
@Injectable()
export class GetUserController
{
    constructor(
        @Inject(IGET_USER_SERVICE)
        private readonly getService: IGetUserService,
    ) {}

    @Get()
    public async getUsers(@Query() query: FilterUserCommand, @Res() res: Response)
    {
        try {
            const users = await this.getService.getAll(query);
            return JsonResponser.responseSuccess(res, users);
        } catch (error) {
            return ExceptionReporter.reportError(res, error);
        }
    }
}