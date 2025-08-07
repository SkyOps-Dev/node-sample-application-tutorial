const express = require('express');
const mysql = require('mysql2/promise');
require('dotenv').config(); // Load .env

const app = express();
const port = process.env.PORT || 3000;

const DB_HOST = process.env.DB_HOST;
const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DB_NAME = process.env.DB_NAME;

let dbConnected = false;
let dbError = null;

async function checkDBConnection(retries = 5, delay = 3000) {
  while (retries) {
    try {
      const connection = await mysql.createConnection({
        host: DB_HOST,
        user: DB_USER,
        password: DB_PASSWORD,
        database: DB_NAME,
      });
      await connection.query('SELECT 1');
      dbConnected = true;
      console.log('✅ Connected to MySQL database');
      await connection.end();
      return;
    } catch (err) {
      retries--;
      dbConnected = false;
      dbError = err.message;
      console.error(`❌ Failed to connect to MySQL. Retries left: ${retries}`);
      await new Promise(res => setTimeout(res, delay));
    }
  }
}

app.get('/', async (req, res) => {
  if (dbConnected) {
    res.send(`✅ Connected to MySQL! Host: ${DB_HOST}`);
  } else {
    res.send(`❌ MySQL not connected: ${dbError}`);
  }
});

app.listen(port, async () => {
  console.log(`🚀 Server started on port ${port}`);
  await checkDBConnection();
});
