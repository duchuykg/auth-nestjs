import { Provider } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { TokenManager } from '../services/token-manager';
import { HasherManager } from '../services/hasher-manager';
import { IAUTH_SERVICE } from '../services/contracts/auth.service.interface';
import { ITOKEN_MANAGER } from '../services/contracts/token-manager.interface';
import { IHASHER_MANAGER } from '../services/contracts/hasher-manager.interface';

export const ServiceProviders: Provider[] = [
    { provide: IAUTH_SERVICE, useClass: AuthService },
    { provide: IHASHER_MANAGER, useClass: HasherManager },
    { provide: ITOKEN_MANAGER, useClass: TokenManager },
];
