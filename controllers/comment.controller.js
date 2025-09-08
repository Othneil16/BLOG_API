const commentModel = require("../models/comment.model");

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
