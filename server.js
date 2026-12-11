import express from 'express';
import morgan from 'morgan';
import movieRoutes from './routes/movies.js';
import handleNotFound from './middleware/error.js';

const app = express();
const Port = 8080;

app.set('view engine', 'ejs');

app.use(morgan('tiny'));
app.use(express.static('public'));
app.use('/uploads', express.static('uploads')); // hogy elerheto legyen
app.use(express.urlencoded({ extended: true }));
app.use('/', movieRoutes);
app.use(handleNotFound);

app.listen(Port, () => {
  console.log(`Server is listening on http://localhost:${Port}`);
});
