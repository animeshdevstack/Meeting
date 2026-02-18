const { TryCatch } = require("../helper/errorhandler.helper");
const { 
    createPlanServices, 
    getPlanServices, 
    getPlanByIdServices, 
    updatePlanServices, 
    deletePlanServices 
} = require("../services/plan.services");
const mongoose = require("mongoose");

const createPlan = TryCatch(async (req, res) => {
    const userId = req.user.id;
    const createdPlan = await createPlanServices({ ...req.body, userId });
    res.status(201).json({
        success: true,
        message: "createPlan",
        createdPlan
    });
});


const getPlan = TryCatch(async (req, res) => {
        const userId = req.user.id;
        const getPlans = await getPlanServices({ userId: new mongoose.Types.ObjectId(userId) });
        res.status(200).json({
            success: true,
            message: "getPlan",
            getPlans
        });
});

const getPlanById = TryCatch(async (req, res) => {
        const { id } = req.params;
        const userId = req.user.id;
        const getPlanById = await getPlanByIdServices({ id, userId });
        res.status(200).json({
            success: true,
            message: "getPlanById",
            getPlanById
        });
});

const updatePlan = TryCatch(async (req, res) => {
        const userId = req.user.id;
        const { id } = req.params;
        const updatedPlan = await updatePlanServices({ ...req.body, userId, id });
        res.status(200).json({  
            success: true,
            message: "updatePlan",
            updatedPlan
        });
});

const deletePlan = TryCatch(async (req, res) => {
        const userId = req.user.id;
        const { id } = req.params;
        const deletedPlan = await deletePlanServices({ userId, id });
        res.status(200).json({
            success: true,
            message: "deletePlan",
            deletedPlan
        });
});

module.exports = { createPlan, getPlan, getPlanById, updatePlan, deletePlan };