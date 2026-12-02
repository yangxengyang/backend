import 'dotenv/config';
import { DataSource } from 'typeorm';

const AppDataSource = new DataSource({
  type: 'mysql',

  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  entities: [import.meta.dirname + '/../modules/**/*.entity{.ts,.js}'],

  migrations: [import.meta.dirname + '/migrations/*{.ts,.js}'],

  synchronize: false,
  migrationsRun: false,

  migrationsTableName: 'typeorm_migrations',
});

export default AppDataSource;