const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    console.log("\n================ JWT AUTH =================");

    console.log("Authorization Header:");
    console.log(req.headers.authorization);

    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      console.log("❌ No Token Found");

      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided.",
      });
    }

    console.log("\nReceived Token:");
    console.log(token);

    // Decode without verification
    const decodedToken = jwt.decode(token);

    console.log("\nDecoded WITHOUT Verify:");
    console.log(decodedToken);

    console.log("\nJWT Secret:");
    console.log(process.env.JWT_SECRET);

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    console.log("\nDecoded AFTER Verify:");
    console.log(decoded);

    const user = await User.findById(decoded.id).select(
      "-password"
    );

    if (!user) {
      console.log("❌ User Not Found");

      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    console.log("✅ Authenticated User:");
    console.log(user.email);

    req.user = user;

    next();
  } catch (error) {
    console.log("\n=========== JWT ERROR ===========");

    console.log("Error Name:");
    console.log(error.name);

    console.log("\nError Message:");
    console.log(error.message);

    if (error.expiredAt) {
      console.log("\nExpired At:");
      console.log(error.expiredAt);
    }

    console.log("\nStack:");
    console.log(error.stack);

    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = protect;