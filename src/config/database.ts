import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export function getDatabaseConfig(configService: ConfigService): TypeOrmModuleOptions {
    const dbHost = configService.get<string>('DB_HOST', 'localhost');
    const dbPort = Number(configService.get<string>('DB_PORT', '5432'));
    const dbUsername = configService.get<string>('DB_USERNAME', 'auth-db');
    const dbPassword = configService.get<string>('DB_PASSWORD', '123456');
    const dbDatabase = configService.get<string>('DB_DATABASE', 'nest');

    return {
        type: 'postgres',
        host: dbHost,
        port: dbPort,
        username: dbUsername,
        password: dbPassword,
        database: dbDatabase,
        autoLoadEntities: true,
        synchronize: false,
        logging: true,
  };
}
