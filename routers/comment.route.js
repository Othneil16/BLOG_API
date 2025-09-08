const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const { createAComment } = require('../controllers/comment.controller');

const commentRouter = express.Router();

commentRouter.post("/createcomment/:postid", authMiddleware, createAComment);

module.exports = commentRouter;