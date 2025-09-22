import { Response } from 'express';
import JsonResponser from './json-responser';
import { ErrorStatus } from './error-status';
import { ConflictException, HttpStatus, NotFoundException, BadRequestException, UnauthorizedException } from '@nestjs/common';

export class ExceptionReporter 
{
    static reportError(res: Response, error: any) 
    {
        return JsonResponser.responseError(
            res,
            error.message || 'Server error',
            ExceptionReporter.getErrorDataForResponse(error),
            ExceptionReporter.specifyDetailErrorCode(error),
            ExceptionReporter.specifyHttpStatusCode(error)
        );
    }

    static getErrorDataForResponse(error: any) 
    {
        if (error && typeof error.getErrors === 'function') {
            return error.getErrors();
        }
        return null;
    }

    static specifyDetailErrorCode(error: any): string 
    {
        switch (error?.constructor) {
            case NotFoundException:
                return ErrorStatus.NOT_FOUND;
            case BadRequestException:
                return ErrorStatus.INVALID_INPUT;
            case ConflictException:
                return ErrorStatus.CONFLICT;
            case UnauthorizedException:
                return ErrorStatus.UNAUTHORIZED;
            default:
                return ErrorStatus.UNKNOWN;
        }
    }

    static specifyHttpStatusCode(error: any): number 
    {
        switch (error?.constructor) {
            case BadRequestException:
                return HttpStatus.BAD_REQUEST;       
            case NotFoundException:
                return HttpStatus.NOT_FOUND;          
            case ConflictException:
                return HttpStatus.CONFLICT;
            case UnauthorizedException:
                return HttpStatus.UNAUTHORIZED;
            default:
                return HttpStatus.INTERNAL_SERVER_ERROR; 
        }
    }
}