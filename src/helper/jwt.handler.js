const jwt = require("jsonwebtoken");

const generateToken = (data, timmer = "1h") => {
    return jwt.sign(data, process.env.JWT_SECRET, { expiresIn: timmer });
}

const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
}

module.exports = { generateToken, verifyToken };