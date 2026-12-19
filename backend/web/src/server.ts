import app, { initializeDatabase } from "./app"
import config from 'config'

const port = Number(process.env.PORT) || config.get<number>('app.port')

async function startServer() {
    try {
        await initializeDatabase();

        app.listen(port, () => {
            console.log(`app started on port ${port}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();
