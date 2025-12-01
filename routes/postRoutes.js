const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');

router.get('/', postController.getAllPosts);
router.get('/create', postController.getCreateForm);
router.post('/create', postController.createPost);
router.get('/edit/:id', postController.getEditForm);
router.post('/edit/:id', postController.updatePost);
router.post('/delete/:id', postController.deletePost);

module.exports = router;
