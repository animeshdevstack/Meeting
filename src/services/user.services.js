const bcrypt = require("bcrypt");
const userModel = require("../model/user.model");
const { generateToken } = require("../helper/jwt.handler");

const signupUserServices = async(data) => {
    try {
        const { name, email, password } = data;
        if(!name || !email || !password) {
            throw new Error("All fields are required");
        }
        const user = await userModel.findOne({ email: email });
        if (user) {
            throw new Error("User already exists");
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new userModel({ name: name, email: email, password: hashedPassword });
        await newUser.save();
        return newUser;
    } catch (error) {
        throw new Error(error.message);
    }
}

const signinUserServices = async(data) => {
    try {
        const { email, password } = data;
        const user = await userModel.findOne({ email: email });
        if (!user) {
            throw new Error("User not found");
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error("Invalid password");
        }
        const token = generateToken({ id: user._id, email: user.email }, "7d");
        return { name: user.name, email: user.email, token };
    } catch (error) {
        throw new Error(error.message);
    }
}

module.exports = { signupUserServices, signinUserServices };
