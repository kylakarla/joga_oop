import ArticleDbModel from'../models/article.js';
const ArticleModel = new ArticleDbModel();

class ArticleController {
    async getAllArticles(req, res) {
        try {
            const articles = await ArticleModel.findAll();
            res.status(200).json({articles: articles } );
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch articles' });
        }
    }

    async getArticleBySlug(req, res) {
        try {
            const article = await ArticleModel.findOne(req.params.slug);
            res.status(200).json({article: article } );
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch article data' });
        }
    }

    async createNewArticle(req, res) {
        try {
            const newArticle = {
                name: req.body.name,
                slug: req.body.slug,
                image: req.body.image,
                body: req.body.body,
                published: new Date().toISOString().slice(0, 19).replace('T', ' '),
                author_id: req.body.author_id
            };
            const insertId = await ArticleModel.create(newArticle);
            const createdArticle = await ArticleModel.findById(insertId);
            res.status(201).json({ article: createdArticle });
            
        } catch (error) {
            res.status(500).json({ error: 'Failed to create article' });
        }
    }
    async updateArticle(req, res) {
  try {
    const articleId = req.params.id;

    const updatedArticle = {
      name: req.body.name,
      slug: req.body.slug,
      image: req.body.image,
      body: req.body.body,
      published: new Date().toISOString().slice(0, 19).replace('T', ' '),
      author_id: req.body.author_id
    };

    const affectedRows = await ArticleModel.update(articleId, updatedArticle);

    if (affectedRows > 0) {
      const article = await ArticleModel.findById(articleId);
      res.status(200).json({ article });
    } else {
      res.status(404).json({ error: 'Article not found or not updated' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update article' });
  }
}
async deleteArticle(req, res) {
  try {
    const articleId = req.params.id;
    const affectedRows = await ArticleModel.delete(articleId);

    if (affectedRows > 0) {
      res.status(200).json({ message: 'Article deleted successfully' });
    } else {
      res.status(404).json({ error: 'Article not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete article' });
  }
}
}
export default new ArticleController();