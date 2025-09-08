const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const { createAPost, getAPost, getAPostByAuthor } = require("../controllers/post.controller");

const postRouter = express.Router();

postRouter.post("/createpost", authMiddleware, createAPost);
postRouter.get("/getapost/:postid", authMiddleware, getAPost);
postRouter.get("/getauserpost/:postid", authMiddleware, getAPostByAuthor);

module.exports = postRouter;



