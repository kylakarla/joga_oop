import express from 'express';
const router = express.Router();

import authorControllerClass from '../controllers/author.js';
const authorController = new authorControllerClass();
// Näide: kõik autorid
router.get('/:author_id', (req, res) => {
    authorController.getAuthorById(req, res);
});

export default router;