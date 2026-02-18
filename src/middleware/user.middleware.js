// const userModel = require("../model/user.model");
// const { TryCatch } = require("../helper/errorhandler.helper");

// const userMiddleware = TryCatch(async (req, res, next) => {
//     try {
//         const userId = req.user._id;
//         const user = await userModel.findById(userId);
//         return userId === user._id ? next() : res.status(401).json({ message: "Unauthorized" });
//     } catch (error) {
//         res.status(500).json({ message: "Internal server error from user middleware", error });
//     }
// });

// module.exports = userMiddleware;
