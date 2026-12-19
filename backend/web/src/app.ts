
import config from 'config';
import express, { json } from 'express';
import errorHandler from './middlewares/error/error-handler';
import notFound from './middlewares/not-found';
import allowRouter from './routers/allow';
import appRouter from './routers/app';
import delayRouter from './routers/delay';
import cors from 'cors';
import { Sequelize } from 'sequelize-typescript';
import socket from './middlewares/socket';

const app = express();

const sequelize = process.env.DATABASE_URL
    ? new Sequelize(process.env.DATABASE_URL, {
        dialect: 'postgres',
        models: [__dirname + '/models'],
        logging: false,
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false
            }
        }
    })
    : new Sequelize({
        ...config.get('postgres'),
        models: [__dirname + '/models']
    });

export async function initializeDatabase() {
    await sequelize.authenticate();
    console.log('PostgreSQL Connected');

    await sequelize.sync();
    console.log('Database synchronized');
}

app.use(cors());
app.use(json());
app.use(socket);

app.use('/allow', allowRouter);
app.use('/delay', delayRouter);
app.use('/', appRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
