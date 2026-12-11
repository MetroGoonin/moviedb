import pool from './connection.js';

export async function findReviewsByMovieId(movieId) {
  const [rows] = await pool.query(
    'SELECT reviews.reviewID, reviews.rating, reviews.reviewText, users.name FROM reviews JOIN users ON reviews.userID = users.userID WHERE reviews.movieID = ?',
    [movieId],
  );
  return rows;
}

export async function insertReview(review) {
  const [result] = await pool.query('INSERT INTO reviews (movieID, userID, rating, reviewText) VALUES (?, ?, ?, ?)', [
    review.movieId,
    review.userId,
    review.rating,
    review.reviewText,
  ]);
  return result.insertId;
}
