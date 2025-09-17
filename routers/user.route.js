const express = require('express');

const { createUser, loginUser, getAUser, getUsers, updateuserstatus } = require('../controllers/user.controller');
const authMiddleware = require('../middleware/auth.middleware');

const userRouter = express.Router();

userRouter.post("/createuser", createUser);

userRouter.post("/loginuser", loginUser);

userRouter.get("/getuser/:userid", getAUser);

userRouter.get("/getusers", getUsers);

userRouter.get("/updateuserstatus",authMiddleware,updateuserstatus)

module.exports = userRouter;