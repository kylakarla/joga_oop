import express from 'express';
const app = express();
const PORT = 3026;

app.use(express.urlencoded({ extended: true }));
// Middleware for JSON parsing
app.use(express.json());
import authorRouter from './routers/author.js';

// Ainult üks root route!

// Import and use the article router
import articleRouter from './routers/article.js';
app.use('/article', articleRouter);
app.use('/author', authorRouter);


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

