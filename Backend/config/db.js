import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'nimesh1999', // replace with actual password
  database: 'ama',
  waitForConnections: true,
  connectionLimit: 10,
  port: 3306,
});

export default pool;
