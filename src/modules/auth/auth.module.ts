import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { UserModule } from '../user/user.module'; 
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './strategies/jwt.stategy';
import { ServiceProviders } from './providers/service.provider';

@Module({
    imports: [
        UserModule,
        PassportModule,
        JwtModule.register({}), 
    ],
    controllers: [AuthController],
    providers: [
        ...ServiceProviders,
        JwtStrategy
    ],
})
export class AuthModule {}
