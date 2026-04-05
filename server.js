const express = require('express');
const bodyParser = require('body-parser');
const pool = require('./db');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('.'));

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

////////////////////////
// DONOR ROUTES
////////////////////////
app.get('/donors', async (req, res) => {
    const result = await pool.query('SELECT * FROM donor ORDER BY id ASC');
    res.json(result.rows);
});

app.post('/donors', async (req, res) => {
    const { location, contact, type } = req.body;
    await pool.query('INSERT INTO donor (location, contact, type) VALUES ($1,$2,$3)', [location, contact, type]);
    res.sendStatus(201);
});

app.put('/donors/:id', async (req, res) => {
    const { id } = req.params;
    const { location, contact, type } = req.body;
    await pool.query('UPDATE donor SET location=$1, contact=$2, type=$3 WHERE id=$4', [location, contact, type, id]);
    res.sendStatus(200);
});

app.delete('/donors/:id', async (req, res) => {
    const { id } = req.params;
    await pool.query('DELETE FROM donor WHERE id=$1', [id]);
    res.sendStatus(200);
});

////////////////////////
// FOOD ITEM ROUTES
////////////////////////
app.get('/food-items', async (req, res) => {
    const result = await pool.query('SELECT * FROM food_item ORDER BY f_id ASC');
    res.json(result.rows);
});

app.post('/food-items', async (req, res) => {
    const { name, quantity, expiry_date, donor_id } = req.body;
    await pool.query(
        'INSERT INTO food_item (name, quantity, expiry_date, donor_id) VALUES ($1,$2,$3,$4)',
        [name, quantity, expiry_date, donor_id]
    );
    res.sendStatus(201);
});

app.put('/food-items/:id', async (req, res) => {
    const { id } = req.params;
    const { name, quantity, expiry_date, donor_id } = req.body;
    await pool.query(
        'UPDATE food_item SET name=$1, quantity=$2, expiry_date=$3, donor_id=$4 WHERE f_id=$5',
        [name, quantity, expiry_date, donor_id, id]
    );
    res.sendStatus(200);
});

app.delete('/food-items/:id', async (req, res) => {
    const { id } = req.params;
    await pool.query('DELETE FROM food_item WHERE f_id=$1', [id]);
    res.sendStatus(200);
});

////////////////////////
// COLLECTION ROUTES
////////////////////////
app.get('/collections', async (req, res) => {
    const result = await pool.query('SELECT * FROM collection ORDER BY c_id ASC');
    res.json(result.rows);
});

app.post('/collections', async (req, res) => {
    const { date, status, food_id } = req.body;
    await pool.query(
        'INSERT INTO collection (date, status, food_id) VALUES ($1,$2,$3)',
        [date, status, food_id]
    );
    res.sendStatus(201);
});

app.put('/collections/:id', async (req, res) => {
    const { id } = req.params;
    const { date, status, food_id } = req.body;
    await pool.query(
        'UPDATE collection SET date=$1, status=$2, food_id=$3 WHERE c_id=$4',
        [date, status, food_id, id]
    );
    res.sendStatus(200);
});

app.delete('/collections/:id', async (req, res) => {
    const { id } = req.params;
    await pool.query('DELETE FROM collection WHERE c_id=$1', [id]);
    res.sendStatus(200);
});

////////////////////////
// REDISTRIBUTION ROUTES
////////////////////////
app.get('/redistributions', async (req, res) => {
    const result = await pool.query('SELECT * FROM redistribution ORDER BY ri_id ASC');
    res.json(result.rows);
});

app.post('/redistributions', async (req, res) => {
    const { condition_text, food_id, date } = req.body;
    await pool.query(
        'INSERT INTO redistribution (condition_text, food_id, date) VALUES ($1,$2,$3)',
        [condition_text, food_id, date]
    );
    res.sendStatus(201);
});

app.put('/redistributions/:id', async (req, res) => {
    const { id } = req.params;
    const { condition_text, food_id, date } = req.body;
    await pool.query(
        'UPDATE redistribution SET condition_text=$1, food_id=$2, date=$3 WHERE ri_id=$4',
        [condition_text, food_id, date, id]
    );
    res.sendStatus(200);
});

app.delete('/redistributions/:id', async (req, res) => {
    const { id } = req.params;
    await pool.query('DELETE FROM redistribution WHERE ri_id=$1', [id]);
    res.sendStatus(200);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));