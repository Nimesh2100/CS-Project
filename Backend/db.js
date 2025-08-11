// db.js
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'db4free.net',
  user: 'teafarm',       // Replace with what you created
  password: 'teafarm123',
  database: 'teafarm',
  port: 3306
});

connection.connect((err) => {
  if (err) {
    console.error('❌ DB connection failed:', err.message);
    return;
  }
  console.log('✅ Connected to db4free MySQL!');
});

module.exports = connection;
