import { Response } from 'express';
import { HttpStatus } from '@nestjs/common';

export default class JsonResponser 
{
    static response(
        res: Response,
        message: string,
        data: any,
        responseCode: string,
        httpStatus: number,
        isSuccess: boolean = true,
    ) {
        const payload: Record<string, any> = {
            success: isSuccess,
            code: responseCode,
            message: message,
        };
        if (data !== undefined && data !== null) {
            const propName = isSuccess ? 'data' : 'error';
            payload[propName] = data;
        }
        return res.status(httpStatus).json(payload);
    }

    static responseCreated(res: Response, data: any, message = 'Created record successfully') 
    {
        return this.response(
            res,
            message, 
            data, 
            'ok', 
            HttpStatus.CREATED, 
            true
        );
    }

    static responseUpdated(res: Response, message = 'Updated record successfully') {
        return this.response(
            res,
            message, 
            null, 
            'ok', 
            HttpStatus.OK, 
            true
        );
    }

    static responseDeleted(res: Response, message = 'Deleted record successfully') 
    {
        return this.response(
            res,
            message, 
            null, 
            'ok', 
            HttpStatus.OK, 
            true
        );
    }

    static responseEmptyResult(res: Response, data: any, message = 'No data found') 
    {
        return this.response(
            res,
            message, 
            data, 
            'empty_result', 
            HttpStatus.OK, 
            true
        );
    }

    static responseReceived(res: Response, data: any, message = 'Received data successfully') {
        return this.response(
            res,
            message, 
            data, 
            'ok', 
            HttpStatus.OK, 
            true,
        );
    }

    static responseSuccess(res: Response, data: any, message = 'Successfully') 
    {
        return this.response(
            res,
            message, 
            data, 
            'ok', 
            HttpStatus.OK, 
            true,
            
        );
    }

    static responseError(res: Response,message: string, error: any, responseCode = 'server_error', httpStatus = HttpStatus.INTERNAL_SERVER_ERROR) 
    {
        return this.response(
            res,
            message, 
            error, 
            responseCode, 
            httpStatus, 
            false
        );
    }
}