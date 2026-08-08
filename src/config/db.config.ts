import { PostgresDataSourceOptions } from 'typeorm/driver/postgres/PostgresDataSourceOptions.js';
import * as path from 'path';
import { registerAs } from '@nestjs/config';

export default registerAs('dbconfig.dev', (): PostgresDataSourceOptions => ({
  url: process.env.url,
  type: 'postgres',
  entities: [path.resolve(__dirname, '..') + '/**/*.entity{.ts,.js}'],
  synchronize: true,
}));
