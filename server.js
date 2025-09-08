const express = require('express');
const { connectDb } = require('./connect');
const userRouter = require('./routers/user.route');
const postRouter = require('./routers/post.route');
const commentRouter = require('./routers/comment.route');

require("dotenv").config()

const port = process.env.port || 4002;
const app = express();


app.use(express.json());

app.use("/api/v1/", userRouter);
app.use("/api/v1/", postRouter);
app.use("/api/v1/", commentRouter);

app.listen(port, async()=>{
    await connectDb()
    console.log(`Server is listening on port: ${port}`)
})
