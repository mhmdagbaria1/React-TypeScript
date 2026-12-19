
import express, { json } from 'express';
import errorHandler from './middlewares/error/error-handler';
import notFound from './middlewares/not-found';
import allowRouter from './routers/allow';
import appRouter from './routers/app';
import delayRouter from './routers/delay';
import cors from 'cors';
import socket from './middlewares/socket';
import sequelize from './db/sequelize';

const app = express();

export async function initializeDatabase() {
    await sequelize.authenticate();
    console.log('PostgreSQL Connected');

    await sequelize.sync();
    console.log('Database synchronized');
}

app.use(cors({
    origin: 'https://mhmdagbaria1.github.io',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    credentials: true
}));

app.use(json());
app.use(socket);

app.use('/allow', allowRouter);
app.use('/delay', delayRouter);
app.use('/', appRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
