import { PostgresDataSourceOptions } from 'typeorm/driver/postgres/PostgresDataSourceOptions.js';
import * as path from 'path';

export default (): PostgresDataSourceOptions => ({
  url: process.env.url,
  type: 'postgres',
  entities: [path.resolve(__dirname, '..') + '/**/*.entity{.ts,.js}'],
  synchronize: false,
});
