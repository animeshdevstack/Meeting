const express = require("express");
const userRouter = require('./user.routes')
const planRouter = require('./plan.routes')

const router = express.Router();


router.use("/user", userRouter);
router.use("/plan", planRouter);
// router.use("/payment", require("./payment.routes"));

module.exports = router;