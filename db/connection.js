// yoinkoltam szemirol, de szetvalasztottam a poolt kulon fileba mert a fullstack peldaban igy van es azt irja a kovetelmeny h legyen minden kulon
import mysql from 'mysql2/promise';

// connection pooling
const pool = mysql.createPool({
  host: 'localhost',
  port: 3306,
  connectionLimit: 4,
  database: 'movies',
  password: 'movies123',
  user: 'movieguy',
  allowPublicKeyRetrieval: true, // a mysql 8.4 jelszohitelesitese miatt kell localhoston
});

export default pool;
