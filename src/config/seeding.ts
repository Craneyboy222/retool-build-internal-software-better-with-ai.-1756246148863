import { join } from 'path';

export const seedingConfig = {
  directory: join(__dirname, '../seeds'),
  loadExtensions: ['.js', '.ts']
};