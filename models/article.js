import BaseSQLModel from './base.js';

class ArticleModel extends BaseSQLModel {
  constructor() {
    super('article'); // Tabeli nimi
  }
  async findAll() {
        const articles = await super.findAll();
        return articles;
    }

async findOne(slug) {
        const article= await super.findOne('slug', slug);
        return article;
    }

    async findMany(author) {
        const article = await super.findMany('author_id', author.id);
        return article;
    }
    async create(article) {
        const newArticleId = await super.create(article);
        return newArticleId;
    } 
}


export default ArticleModel;