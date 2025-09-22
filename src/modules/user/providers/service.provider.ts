import { Provider } from '@nestjs/common';
import { GetUserService } from '../services/get-user.service';
import { CreateUserService } from '../services/create-user.service';
import { IGET_USER_SERVICE } from '../services/contracts/get-user.service.interface';
import { ICREATE_USER_SERVICE } from '../services/contracts/create-user.service.interface';

export const ServiceProviders: Provider[] = [
    { provide: IGET_USER_SERVICE, useClass: GetUserService },
    { provide: ICREATE_USER_SERVICE, useClass: CreateUserService }
];
