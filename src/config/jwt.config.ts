import { registerAs } from '@nestjs/config';

export default registerAs('jwt', () => ({
    secret: process.env.JWT_SECRET,
    ttl: parseInt(process.env.JWT_TTL || '15', 10),
}));
