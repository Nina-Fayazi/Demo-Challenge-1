const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');


router.get('/', articleController.getAllArticles);
router.get('/new/article', articleController.getNewArticleForm);
router.post('/new/article', articleController.createArticle);
router.get('/article/:id', articleController.getArticleById);
router.get('/edit/article/:id', articleController.getEditArticleForm);
router.post('/edit/article/:id', articleController.updateArticle); 
router.get('/delete/article/:id', articleController.deleteArticle); 

module.exports = router;