import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  let token;

  // Check authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

    console.log("TOKEN:", token);
  // No token
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized access",
    });
  }

  try {
  console.log("AUTH HEADER:", req.headers.authorization);

  const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET
  );

  console.log("DECODED:", decoded);

  req.user = await User.findById(decoded.id).select(
    "-password"
  );

  console.log("FOUND USER:", req.user);

  next();
} catch (error) {
  console.log("AUTH ERROR:", error);
  return res.status(401).json({
    success: false,
    message: "Invalid token",
  });
}
};

export default protect;