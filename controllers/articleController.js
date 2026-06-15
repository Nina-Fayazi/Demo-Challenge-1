const Article = require('../models/Article');


exports.getAllArticles = async (req, res) => {
    try {
        const articles = await Article.find().sort({ createdAt: -1 });
        res.render('index', { articles, error: null });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};


exports.getNewArticleForm = (req, res) => {
    res.render('new', { error: null, data: {} });
};


exports.createArticle = async (req, res) => {
    try {
        const { title, article } = req.body;
        const newArticle = new Article({ title, article });
        await newArticle.save();
        res.redirect('/');
    } catch (err) {
       
        const errorMsg = err.errors ? Object.values(err.errors).map(e => e.message).join(', ') : err.message;
        res.render('new', { error: errorMsg, data: req.body });
    }
};


exports.getArticleById = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);
        if (!article) return res.status(404).send('Article top found');
        res.render('show', { article });
    } catch (err) {
        res.status(400).send('Invalid ID');
    }
};


exports.getEditArticleForm = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);
        if (!article) return res.status(404).send('Article not found');
        res.render('edit', { article, error: null });
    } catch (err) {
        res.status(400).send('Invalid ID');
    }
};


exports.updateArticle = async (req, res) => {
    try {
        const { title, article } = req.body;
        
        await Article.findByIdAndUpdate(req.params.id, { title, article }, { runValidators: true });
        res.redirect(`/article/${req.params.id}`);
    } catch (err) {
        const errorMsg = err.errors ? Object.values(err.errors).map(e => e.message).join(', ') : err.message;
        const currentData = { _id: req.params.id, title: req.body.title, article: req.body.article };
        res.render('edit', { article: currentData, error: errorMsg });
    }
};


exports.deleteArticle = async (req, res) => {
    try {
        await Article.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (err) {
        res.status(500).send('Delete failed');
    }
};