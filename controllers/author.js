import AuthorDbmodel from '../models/author.js';
import ArticleDbModel from '../models/article.js';

const authormodel = new AuthorDbmodel();
const articleModel = new ArticleDbModel();


class AuthorController {
  async getAuthorById(req, res) {
    try {
        console.log(req.params.author_id);
      const author = await authormodel.findById(req.params.author_id);
console.log(author);
      const articles = await articleModel.findMany(author);
      author.articles = articles;
      res.status(201).json({author:author});
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch authors' });
    }
  }
}

export default AuthorController;