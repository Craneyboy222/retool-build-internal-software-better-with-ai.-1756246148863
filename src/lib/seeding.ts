import { seedDatabase } from '../utils/seeding';

export async function runSeeding() {
  try {
    await seedDatabase();
    console.log('Seeding executed successfully.');
  } catch (err) {
    console.error('Error during seeding:', err);
    throw err;
  }
}
