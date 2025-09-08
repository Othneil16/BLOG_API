const express = require('express');

const { createUser, loginUser, getAUser, getUsers } = require('../controllers/user.controller');

const userRouter = express.Router();

userRouter.post("/createuser", createUser);

userRouter.post("/loginuser", loginUser);

userRouter.get("/getuser/:userid", getAUser);

userRouter.get("/getusers", getUsers);

module.exports = userRouter;