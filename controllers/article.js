import ArticleDbModel from '../models/article.js';
const ArticleModel = new ArticleDbModel();

class ArticleController {
  async getAll(req, res) {
    try {
      const articles = await ArticleModel.findAll();
      res.status(200).json({ articles });
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch articles' });
    }
  }

  async getAllArticles(req, res) {
    try {
      const articles = await ArticleModel.findAll();
      res.status(200).json({ articles });
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch articles' });
    }
  }

  async getArticlesBySlug(req, res) {
    try {
      const article = await ArticleModel.findOne(req.params.slug);
      res.status(200).json({ article });
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch article by slug' });
    }
  }

  async createNewArticle(req, res) {
    try {
      const newArticle = {
        name: req.body.name,
        slug: req.body.slug,
        image: req.body.image,
        body: req.body.body,
        published: req.body.published,
        author_id: req.body.author_id
      };
      const articleId = await ArticleModel.create(newArticle);
      res.status(201).json({ message: 'Article created', articleId });
    } catch (err) {
      res.status(500).json({ error: 'Failed to create article' });
    }
  }
}

export default new ArticleController();