const express = require("express");
const router = express.Router();
const Post = require("../models/Post.js");

// Create post
router.post("/", async (req, res) => {
    const post = new Post(req.body);
    await post.save();
    res.json(post);
});

// Get all posts
router.get("/", async (req, res) => {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
});

// Like post
router.put("/like/:id", async (req, res) => {
    const post = await Post.findById(req.params.id);
    post.likes.push(req.body.userId);
    await post.save();
    res.json(post);
});

// Comment
router.put("/comment/:id", async (req, res) => {
    const post = await Post.findById(req.params.id);
    post.comments.push(req.body);
    await post.save();
    res.json(post);
});

module.exports = router;