import express from 'express';
const app = express();
const PORT = 3026;


// Middleware for JSON parsing
app.use(express.json());
import authorRouter from './routers/author.js';

// Ainult üks root route!

// Import and use the article router
import articleRouter from './routers/article.js';
app.use('/', articleRouter);
app.use('/author', authorRouter);


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

