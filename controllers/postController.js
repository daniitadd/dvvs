const Post = require('../models/postModel');

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ _id: -1 });
    res.render('index', { posts });
  } catch (err) {
    console.error(err);
    res.status(500).send('DB error');
  }
};

exports.getCreateForm = (req, res) => {
  res.render('create');
};

exports.createPost = async (req, res) => {
  const { title, author, description } = req.body;
  try {
    await Post.create({ title, author, description });
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(400).send('Error creating post');
  }
};

exports.getEditForm = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.redirect('/');
    res.render('edit', { post });
  } catch (err) {
    console.error(err);
    res.redirect('/');
  }
};

exports.updatePost = async (req, res) => {
  const { title, author, description } = req.body;
  try {
    await Post.findByIdAndUpdate(req.params.id, { title, author, description });
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.redirect('/');
  }
};

exports.deletePost = async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.redirect('/');
  }
};
