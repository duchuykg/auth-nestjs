import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { ValidationError } from 'class-validator';
import { ErrorStatus } from '../utils/error-status';

function formatErrors(errors: ValidationError[]): Record<string, string[]> 
{
    const result: Record<string, string[]> = {};

    const traverse = (errs: ValidationError[], parent = '') => {
        errs.forEach((err) => {
        const propertyPath = parent ? `${parent}.${err.property}` : err.property;

        if (err.constraints) {
            result[propertyPath] = Object.values(err.constraints);
        }

        if (err.children && err.children.length > 0) {
            traverse(err.children, propertyPath);
        }
        });
    };

    traverse(errors);
    return result;
}

export const AppValidationPipe = new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
    validationError: { target: false, value: false },
    exceptionFactory: (errors: ValidationError[]) => {
        const errorObj = formatErrors(errors);

        return new BadRequestException({
            success: false,
            code: ErrorStatus.INVALID_INPUT,
            message: 'Validation failed',
            error: errorObj,
        });
    },
});
