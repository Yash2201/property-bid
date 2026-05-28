import User from "../user/model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { buildHttpError } from "../common/helper.js"

export const authenticateUser = async(req) => {
  const { email, password } = req.body;
  const jwtSecret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN || "1d";

  const user = await User.findOne({ email }).lean();
  if (!user) {
    throw buildHttpError("User not found.", 404);
  }

  if (!jwtSecret) {
    throw buildHttpError("JWT secret is not configured.", 500);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw buildHttpError("Invalid email or password.", 401);
  }

  const rawUserObject = {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    savedLocations: user.savedLocations || ""
  };

  const token = jwt.sign(rawUserObject, jwtSecret, { expiresIn });

  return {
    token,
    expiresIn,
    user: rawUserObject,
  };
}
