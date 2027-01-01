const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

const isAdmin = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Access Denied",
      });
    }
    const { userId } = req.user;
    const user = await userModel.findById(userId);
    if (!user || user.role !== "admin") {
      return res.status(403).json({
        message: "Access Denied Not Authorized",
      });
    }
    next();
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
};

module.exports = isAdmin;
