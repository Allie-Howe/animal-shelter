import { DataSource } from 'typeorm';
import { User } from './entity/User';
import { Animal } from './entity/Animal';

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432"),
    username: process.env.DB_USERNAME || "root",
    password: process.env.DB_PASSWORD || "root",
    database: process.env.DB_NAME || "TmpDb",
    entities: ["dist/entity/*.js"],
    synchronize: process.env.NODE_ENV === 'development',
    logging: process.env.NODE_ENV === 'development',
})

export const userRepo = AppDataSource.getRepository(User);
export const animalRepo = AppDataSource.getRepository(Animal);
