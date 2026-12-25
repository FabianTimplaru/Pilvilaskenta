import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import 'dotenv/config';
import { readFileSync } from 'node:fs';

export const OrmConfig: TypeOrmModuleOptions = {
    type: 'mysql',
    host: process.env.DB_HOST,
    port: +process.env.DB_HOST_PORT!,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: ['dist/**/*.entity{.ts,.js}'],
    synchronize: true,
    // New update for mysql12 requiired me to find a roundabout way of connecting to the database
    // Previously, the driver accepted unverified RSA public keys automatically. Now it explicitly rejects them.
    extra: {
        serverPublicKey: readFileSync('./mysql-public-key.pem'),
    }
};