import express from 'express';
const router = express.Router();
import  articleController from '../controllers/article.js';

// Näide: kõik artiklid
router.get('/', (req, res) => articleController.getAllArticles(req, res));
router.get('/article/:slug', (req, res) => articleController.getArticleBySlug(req, res));
router.post('/create', (req, res) => articleController.createNewArticle(req, res));


// Lisa vajadusel teised route'id...

export default router;