const planModel = require("../model/plan.model");
const mongoose = require("mongoose");

const createPlanServices = async (data) => {
    const { name, price, duration, description, userId } = data;
    try {
        // if the user is having the plan with the same - it should not create it again.
        const existingPlan = await planModel.findOne({ name, userId });
        if (existingPlan) {
            throw new Error("Plan already exists");
        }
        const plan = await planModel.create({ name, price, duration, description, userId });
        return plan;
    } catch (error) {
        throw error;
    }
};  

const getPlanServices = async (data) => {
    const { userId } = data;
    try {
        const plan = await planModel.find({ userId });
        return plan;    
    } catch (error) {
        throw error;
    }
};  

const getPlanByIdServices = async (data) => {
    const { id } = data;
    try {
        const plan = await planModel.findById(id);
        return plan;
    } catch (error) {
        throw error;
    }
};  

const updatePlanServices = async (data) => {
    const { id, name, price, duration, description, userId } = data;
    try {
        const plan = await planModel.findByIdAndUpdate(id, { name, price, duration, description, userId }, { returnDocument: 'after' });
        return plan;
    } catch (error) {
        throw error;
    }
};

const deletePlanServices = async (data) => {
    const { id } = data;
    try {
        const plan = await planModel.findByIdAndDelete(id);
        return plan;
    } catch (error) {
        throw error;
    }
};  

module.exports = { 
    createPlanServices, 
    getPlanServices, 
    getPlanByIdServices, 
    updatePlanServices, 
    deletePlanServices 
};  