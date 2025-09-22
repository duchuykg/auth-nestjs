import { DataSource } from 'typeorm';
import User from '../../modules/user/entities/user.entity';

export async function seedUsers(dataSource: DataSource): Promise<void> {
    const userRepo = dataSource.getRepository(User);

    const users = [
        {
            name: 'Duc Huy',
            username: 'duchuy',
            email: 'duchuy@gmail.com',
            passwordHash: 'hashed_password_1',
            signature: 'tnet',
            aboutMe: 'Backend developer',
            phone: '0123456789',
            isAdmin: true,
            isActive: true,
        },
        {
            name: 'Minh Tu',
            username: 'minhtu',
            email: 'minhtu@gmail.com',
            passwordHash: 'hashed_password_2',
            signature: 'mtu',
            aboutMe: 'Frontend developer',
            phone: '0987654321',
            isAdmin: false,
            isActive: true,
        },
        {
            name: 'Thanh Son',
            username: 'thanhson',
            email: 'thanhson@gmail.com',
            passwordHash: 'hashed_password_3',
            signature: 'tson',
            aboutMe: 'Fullstack developer',
            phone: '0112233445',
            isAdmin: false,
            isActive: true,
        },
    ];

    for (const user of users) {
        await userRepo.save(user);
    }
}

