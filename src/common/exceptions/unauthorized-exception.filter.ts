import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    UnauthorizedException,
} from '@nestjs/common';
import { Response } from 'express';
import { ErrorStatus } from '../utils/error-status';

@Catch(UnauthorizedException)
export class UnauthorizedExceptionFilter implements ExceptionFilter {
    catch(exception: UnauthorizedException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const res = ctx.getResponse<Response>();

        res.status(401).json({
            success: false,
            code: ErrorStatus.UNAUTHORIZED,
            message: 'Unauthorized',
        });
    }
}
