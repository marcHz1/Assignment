const { createPool } = require('mysql');

const pool = createPool({
    host: 'localhost',
    user: 'root',
    password: 'aleppo123',
    insecureAuth: true,
    database: 'assignment',
    connectionLimit: 10
});

module.exports = { pool };