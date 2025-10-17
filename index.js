import express from 'express';
const app = express();
const PORT = 3026;
import session from 'express-session';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({ extended: true }));

import hbs from 'express-handlebars';
app.set ('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');
app.engine('hbs', hbs.engine({ extname: 'hbs', 
    defaultLayout: 'main', layoutsDir: __dirname + '/views/layouts/' }));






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

