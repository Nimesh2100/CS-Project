import mysql from 'mysql2/promise';
import db from '../config/db.js';

const pool = mysql.createPool(db);

const execute = async (sql, params = []) => {
    const [rows] = await pool.execute(sql, params); //Call db, execute sql, return results
    return rows;
}

export default {execute};