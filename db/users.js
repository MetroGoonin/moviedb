import pool from './connection.js';

export async function findAllUsers() {
  const [rows] = await pool.query('SELECT * FROM users');
  return rows;
}
