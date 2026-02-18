const express = require("express");
const middleware = require("../middleware/jwt.middleware");
const { createPlan, 
    getPlan, 
    getPlanById, 
    updatePlan, 
    deletePlan 
} = require("../controller/plan.controller");

const planRouter = express.Router();

planRouter.route("/").post(middleware, createPlan).get(middleware, getPlan);
planRouter.route("/:id").get(middleware, getPlanById).put(middleware, updatePlan).delete(middleware, deletePlan);

module.exports = planRouter;
