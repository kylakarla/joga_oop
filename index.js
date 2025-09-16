import express from 'express';
const app = express();
const PORT = 3026;
import session from 'express-session';

app.use(express.urlencoded({ extended: true }));
// Middleware for JSON parsing
app.use(express.json());
import authorRouter from './routers/author.js';


app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 * 24 } // Set to true if using HTTPS
}));
// Ainult üks root route!

import userRoutes from './routers/users.js';
app.use('/', userRoutes);


// Import and use the article router
import articleRouter from './routers/article.js';
app.use('/article', articleRouter);
app.use('/author', authorRouter);


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

