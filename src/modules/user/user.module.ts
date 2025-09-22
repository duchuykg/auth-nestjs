import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import UserEntity from './entities/user.entity';
import { CreateUserController } from './create-user.controller';
import { ServiceProviders } from './providers/service.provider';
import { GetUserController } from 'src/modules/user/get-user.controller';
import { RepositoryProviders } from './providers/repository.provider';

@Module({
    imports: [
        TypeOrmModule.forFeature([UserEntity]),
    ],
    controllers: [
        GetUserController,
        CreateUserController
    ],
    providers: [
        ...RepositoryProviders,
        ...ServiceProviders,
    ],
    exports: [
        ...ServiceProviders,
    ],
})
export class UserModule {}