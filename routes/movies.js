// express router
import express from 'express';
import { findAllMovies, insertMovie, findMovieById } from '../db/movies.js';
import { findReviewsByMovieId, insertReview } from '../db/reviews.js';
import { removeUploadedFile, upload } from '../middleware/upload.js';
import { validateCover, validateFields, validateReview, readQuery, validateSearch } from '../middleware/validation.js';
import { findAllUsers } from '../db/users.js';

const router = new express.Router();

router.get('/', async (req, res) => {
  const filters = {
    title: readQuery(req.query.title),
    genre: readQuery(req.query.genre),
    minYear: readQuery(req.query.minYear),
    maxYear: readQuery(req.query.maxYear),
  };
  const error = validateSearch(filters);
  if (error) {
    res.status(400).render('index', { movies: [], filters, error });
    return;
  }
  try {
    const movies = await findAllMovies(filters);
    res.render('index', { movies, filters });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { message: 'Database error' });
  }
});

router.get('/movies/new', (req, res) => {
  res.render('upload');
});
// a multer hibait itt kapom el, hogy az urlap hibauzenettel ujra megjelenhessen
function handleUpload(req, res, next) {
  upload.single('cover')(req, res, (err) => {
    if (err) {
      res.status(400).render('upload', { error: `Upload failed: ${err.message}` });
      return;
    }
    next();
  });
}
// a /movies/new utan kell lennie, kulonben a new-t azonositonak venne
router.get('/movies/:id', async (req, res) => {
  try {
    const movie = await findMovieById(req.params.id);
    if (!movie) {
      res.status(404).render('error', { message: 'No such movie in the database, you can upload it yourself!' });
      return;
    }
    const reviews = await findReviewsByMovieId(req.params.id);
    const users = await findAllUsers();
    res.render('movie', { movie, reviews, users, saved: req.query.saved, error: req.query.error });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { message: 'Database error.' });
  }
});
router.post('/movies', handleUpload, async (req, res) => {
  const error = validateFields(req.body) || validateCover(req.file);
  if (error) {
    removeUploadedFile(req.file);
    res.status(400).render('upload', { error });
    return;
  }
  try {
    await insertMovie({
      title: req.body.title.trim(),
      releaseYear: Number(req.body.year),
      genre: req.body.genre.trim(),
      description: req.body.description.trim(),
      coverFile: req.file.filename,
    });
    res.redirect('/');
  } catch (err) {
    console.error(err);
    removeUploadedFile(req.file);
    res.status(500).render('error', { message: 'Database error.' });
  }
});
// siker/hiba utan atiranyitom, az uzenet a cimben utazik: ?saved=1 vagy ?error=vmi
router.post('/movies/:id/reviews', async (req, res) => {
  const { id } = req.params;
  const error = validateReview(req.body);
  if (error) {
    res.redirect(`/movies/${id}?error=${encodeURIComponent(error)}`);
    return;
  }
  try {
    await insertReview({
      movieId: id,
      userId: Number(req.body.userId),
      rating: Number(req.body.rating),
      reviewText: req.body.review.trim(),
    });
    res.redirect(`/movies/${id}?saved=1`);
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { message: 'Database error' });
  }
});

export default router;
