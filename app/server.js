import express from 'express';
import { initDb } from './db/init.js';
import indexRoutes from './routes/index.js';
import usersRoutes from './routes/users.js';

const app = express();
const PORT = 3000;

app.use('/', indexRoutes);
app.use('/users', usersRoutes);

async function startServer() {
    console.log('Waiting for database connection...');

    const maxRetries = 5;
    const retryDelay = 5000;
    let retries = maxRetries;

    while (retries > 0) {
        try {
            await initDb();
            console.log('Database initialized successfully.');
            break;
        } catch (err) {
            retries -= 1;

            if (retries === 0) {
                console.error('Could not connect to database after all retries. Exiting.');
                process.exit(1);
            }

            console.log(`Failed to connect to DB. Retrying... (${retries} attempts left)`);
            await new Promise((resolve) => setTimeout(resolve, retryDelay));
        }
    }

    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server is running on http://localhost:${PORT}`);
        console.log(`Access /users endpoint to see the user list`);
    });
}

startServer();
