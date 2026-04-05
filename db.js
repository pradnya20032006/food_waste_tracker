const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',         // your Postgres username
    host: 'localhost',
    database: 'food_waste_db',  // your database name
    password: '#Oscar1234',
    port: 5432
});

module.exports = pool;