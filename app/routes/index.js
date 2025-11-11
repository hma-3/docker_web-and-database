import express from 'express';
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Web service is running. Go to <a href="/users">/users</a> to see data.');
});

export default router;
