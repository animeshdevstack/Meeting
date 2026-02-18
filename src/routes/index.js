const express = require("express");
const userRouter = require('./user.routes')

const router = express.Router();


router.use("/user", userRouter);
// router.use("/plan", require("./plan.routes"));
// router.use("/payment", require("./payment.routes"));

module.exports = router;