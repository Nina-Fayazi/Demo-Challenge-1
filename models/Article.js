const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        minlength: [26, 'Title must be longer than 25 characters']
    },
    article: {
        type: String,
        required: [true, 'Article content is required'],
        minlength: [101, 'Article must be longer than 100 characters']
    }
}, { timestamps: true });

module.exports = mongoose.model('Article', articleSchema);