const jwt = require("jsonwebtoken");

// require("dotenv").config();

const authMiddleware = (req, res, next) => {

  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  try {
    if (!token) {
      res.status(401).json({
        message: `Token not found`,
      });
    }

    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    if (!decodedToken) {
      res.status(400).json({
        message: `Token unsucessfully decoded`,
      });
    }
     
    req.user = decodedToken;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = authMiddleware;
