const { signupUserServices, signinUserServices } = require("../services/user.services");
const { TryCatch } = require("../helper/errorhandler.helper");

const signupUser = TryCatch(async (req, res) => {
    const { name, email, password } = req.body;
    const user = await signupUserServices({ name, email, password });
    res.status(201).json({ 
        name: user.name,
        email: user.email
    });
});

const signinUser = TryCatch(async (req, res) => {
    const { email, password } = req.body;
    const user = await signinUserServices({ email, password });
    res.status(200).json({ 
        name: user.name,
        email: user.email,
        token: user.token
    });
});

module.exports = { signupUser, signinUser };
