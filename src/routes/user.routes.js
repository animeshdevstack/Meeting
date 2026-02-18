const express = require("express");
const { signupUser, signinUser } = require("../controller/user.controller");

const userRouter = express.Router();

userRouter.post("/signup", signupUser);

userRouter.post("/signin", signinUser);



module.exports = userRouter;