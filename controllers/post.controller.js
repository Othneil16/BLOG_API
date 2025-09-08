const { json } = require("express");
const postModel = require("../models/post.model");
const mongoose = require("mongoose");

//Create a post Handler
exports.createAPost = async (req, res) => {
  const { title, content } = req.body;
  const { userId, username } = req.user;
  if (!title || !content) {
    return res.status(400).json({ message: `Missing fields required` });
  }

  try {
    const post = await postModel.create({
      title,
      content,
      author: userId,
    });

    res.status(200).json({
      message: `A post was made by ${username}`,
      post,
    });
  } catch (error) {
    res.status(500).json({
      message: `Internal server error`,
      error: error.message,
    });
  }
};

exports.getAPost = async (req, res) => {
  const { postid } = req.params;
  if (!postid) {
    return res.status(404).json({
      message: `Id not found`,
    });
  }

  try {
    const post = await postModel.findById(postid);
    if (!post) {
      return res.status(404).json({
        message: `Post not found`,
      });
    }

    res.status(200).json({
      message: `Post with id ${postid} found successfully`,
      post,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

// get a post by the author
exports.getAPostByAuthor = async (req, res) => {
  const { userId, username } = req.user;
  const postid = req.params.postid;

  if (!postid || !userId) {
    return res.status(400).json({
      message: `Missing fields required`,
    });
  }

  try {
    const post = await postModel
      .findOne({
        _id: new mongoose.Types.ObjectId(String(postid)),
        author: new mongoose.Types.ObjectId(String(userId)),
      })
      .populate("author", "username email");

    console.log(post);
    if (!post) {
      return res.status(404).json({
        message: `Post not found`,
      });
    }

    res.status(200).json({
      message: `Post with id: ${postid} made by ${username} is found successfully`,
      post,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

// delete a post
// update a post {content} (should only be the author)
