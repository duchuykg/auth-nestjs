import { Provider } from '@nestjs/common';
import { UserRepository } from '../repositories/user.repository';
import { IUSER_REPOSITORY } from '../repositories/user.repository.interface';

export const RepositoryProviders: Provider[] = [
    { provide: IUSER_REPOSITORY, useClass: UserRepository },
];