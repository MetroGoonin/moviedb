import pool from './connection.js';

// a szurok csak akkor kerulnek az SQL-be, ha meg vannak adva, az ertekek mindig ?-en at mennek (SQL injection ellen)
export async function findAllMovies(filters = {}) {
  const conditions = [];
  const params = [];

  if (filters.title) {
    conditions.push('title LIKE ?');
    params.push(`%${filters.title}%`);
  }
  if (filters.genre) {
    conditions.push('genre = ?');
    params.push(filters.genre);
  }
  if (filters.minYear) {
    conditions.push('releaseYear >= ?');
    params.push(filters.minYear);
  }
  if (filters.maxYear) {
    conditions.push('releaseYear <= ?');
    params.push(filters.maxYear);
  }

  let sql = 'SELECT * FROM movies';
  if (conditions.length > 0) {
    sql += ' WHERE ';
    for (let i = 0; i < conditions.length; i++) {
      if (i > 0) {
        sql += ' AND ';
      }
      sql += conditions[i];
    }
  }

  const [rows] = await pool.query(sql, params);
  return rows;
}
export async function findMovieById(id) {
  const [rows] = await pool.query('SELECT * FROM movies WHERE movieID = ?', [id]);
  return rows[0];
}

export async function insertMovie(movie) {
  const [result] = await pool.query(
    'INSERT INTO movies (title, releaseYear, genre, description, coverFile) VALUES (?, ?, ?, ?, ?)',
    [movie.title, movie.releaseYear, movie.genre, movie.description, movie.coverFile],
  );
  return result.insertId;
}
