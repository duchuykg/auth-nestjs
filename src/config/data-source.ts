import 'dotenv/config';
import { DataSource } from 'typeorm';
import UserModel from '../modules/user/entities/user.entity';

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    username: process.env.DB_USERNAME || 'auth-db',
    password: process.env.DB_PASSWORD || '123456',
    database: process.env.DB_DATABASE || 'nest',
    entities: [UserModel],
    migrations: ['dist/database/migrations/*.js'],
});