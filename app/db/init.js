import { pool } from '../config/db.js';

export async function initDb() {
    const client = await pool.connect();
    try {
        await client.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL
            );
        `);

        const { rows: users } = await client.query('SELECT * FROM users');

        if (users.length === 0) {
            console.log('Inserting initial data...');
            await client.query("INSERT INTO users (name) VALUES ('Alice'), ('Bob'), ('Charlie');");
            console.log('Initial data inserted successfully.');
        } else {
            console.log(`Database already contains ${users.length} users.`);
        }
    } catch (err) {
        console.error('Error initializing database:', err.message);
        throw err;
    } finally {
        client.release();
    }
}
