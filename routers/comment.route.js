const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const { createAComment, getComment, updateComment } = require('../controllers/comment.controller');

const commentRouter = express.Router();

commentRouter.post("/createcomment/:postid", authMiddleware, createAComment);

commentRouter.get("/getcomment/:postId", authMiddleware, getComment);

commentRouter.patch("/updatecomment/:commentId", authMiddleware, updateComment);

module.exports = commentRouter;