import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import type IHasherService from './contracts/hasher-manager.interface';

@Injectable()
export class HasherManager implements IHasherService 
{
    async hash(plain: string): Promise<string> 
    {
        return bcrypt.hash(plain, 10);
    }

    async compare(plain: string, hash: string): Promise<boolean> 
    {
        return bcrypt.compare(plain, hash);
    }
}