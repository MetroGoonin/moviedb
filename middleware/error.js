export default function handleNotFound(req, res) {
  res.status(404).render('error', { message: 'The page you are looking for does not exist, sowwy' });
}
