const express = require('express');
const mysql = require('mysql');
require('dotenv').config();

const app = express();
const port = 3000;

const pool = mysql.createPool({
    connectionLimit: 10,
    host: 'localhost',
    port: 3306,
    user: 'user',
    password: process.env.MYSQL_PASSWORD,
    database: 'ws4',
    charset: 'utf8mb4'
});

app.get('/', (req, res) => {
    pool.getConnection((err, connection) => {
        if (err) {
            res.status(500).json(err);
            return;
        }
        connection.query(`SELECT * FROM message WHERE message_id=1`, (err, results) => {
            connection.release();

            if (err) {
                res.json(500, { error: err});
            } else {
                res.send(results[0].content);
            }
        });
    });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
