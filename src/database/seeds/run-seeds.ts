import { DataSource } from 'typeorm';
import { AppDataSource } from '../../config/data-source';

import { seedUsers } from './user.seed';
// import { seedOther } from './other.seed';
// import { seedAnother } from './another.seed';

const seeders: Array<(dataSource: DataSource) => Promise<void>> = [
    seedUsers,
    // seedOther,
    // seedAnother,
];

async function runAllSeeds() {
    await AppDataSource.initialize();
    for (const seeder of seeders) {
        await seeder(AppDataSource);
    }
    console.log('All seeds completed!');
    process.exit(0);
}

runAllSeeds().catch((error) => {
    console.error(error);
    process.exit(1);
});