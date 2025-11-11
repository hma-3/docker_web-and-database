import express from 'express';
import { pool } from '../config/db.js';

const router = express.Router();

router.get('/', async (req, res) => {
    const client = await pool.connect();
    try {
        const { rows: users } = await client.query('SELECT * FROM users ORDER BY id;');
        res.json(users);
    } catch (err) {
        console.error('Error fetching users:', err.message);
        res.status(500).json({ error: 'Error fetching users from database' });
    } finally {
        client.release();
    }
});

export default router;
