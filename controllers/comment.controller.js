const commentModel = require("../models/comment.model");
const postModel = require("../models/post.model");

exports.createAComment = async (req, res) => {
  const text = req.body.text;
  const post = req.params.postid;
  const { userId, username } = req.user;
  if (!text) {
    return res.status(400).json({
      message: `Missing fields required`,
    });
  }
  try {
    const comment = await commentModel.create({
      text,
      post,
      author: userId,
    });

    return res.status(200).json({
      message: `A comment was made by ${username} under the post with id: ${post}`,
      comment,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

// get a comment
exports.getComment = async (req, res) => {
  const { postId } = req.params;

  if (!postId) {
    return res.status(400).json({
      message: `Missing fields required`,
    });
  }

  try {
    const post = await postModel.findById(postId);
    if (!post) {
      return res.status(404).json({
        message: `Post not found`,
      });
    }

    const comment = await commentModel
      .find({ post: postId })
      .populate("post", "title content");
    if (!comment) {
      return res.status(404).json({
        message: `Comments not found`,
      });
    }

    return res.status(200).json({
      message: `comment for post with id: ${postId} found successfully`,
      comment,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

exports.updateComment = async (req, res) => {
   
  const { text } = req.body;
  const { userId } = req.user;
  const { commentId } = req.params;

  if (!text || !userId || !commentId) {
    return res.status(400).json({
      message: `Missing fields required`,
    });
  }

  try {
    const comment = await commentModel.findById(commentId);
    if (!comment) {
      return res.status(404).json({
        message: `Comment not found`,
      });
    }

    if (comment.author.toString() !== userId.toString()){
      return res.status(400).json({
        message: `Not authorized`,
      });
    }

    comment.text = text;
    await comment.save();

    return res.status(200).json({
      message: `Comment with id: ${commentId} updated successfully`,
      comment,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};


//getcommentbyaauthor