import type { Response } from 'express';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './services/auth.service';
import { LoginCommand } from './commands/login.command';
import { RegisterCommand } from './commands/register.command';
import JsonResponser from '../../common/utils/json-responser';
import { ExceptionReporter } from '../../common/utils/exception-reporter';
import { IAUTH_SERVICE } from './services/contracts/auth.service.interface';
import { Controller, Post, Body, Res, Get, Inject, Req, UseGuards, UnauthorizedException } from '@nestjs/common';

@Controller('auth')
export class AuthController 
{
    constructor(
        @Inject(IAUTH_SERVICE)
        private readonly auth: AuthService
    ) {}

    @Post('register')
    async register(@Body() command: RegisterCommand, @Res() res: Response) 
    {
        try {
            const result = await this.auth.register(command);
            return JsonResponser.responseCreated(res, result);
        } catch (error) {
            return ExceptionReporter.reportError(res, error);
        }
    }

    @Post('login')
    async login(@Body() command: LoginCommand, @Res() res: Response) 
    {
        try {
            const result = await this.auth.login(command);
            return JsonResponser.responseSuccess(res, result);
        } catch (error) {
            return ExceptionReporter.reportError(res, error);
        }
    }

    @UseGuards(AuthGuard('jwt'))
    @Get('me')
    async me(@Req() req: any, @Res() res: Response) 
    {
        try {
            return JsonResponser.responseSuccess(res, req.user);
        } catch (error) {
            return ExceptionReporter.reportError(res, error);
        }
    }
}
