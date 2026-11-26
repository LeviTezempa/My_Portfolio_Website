import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import config from "./../../config/config.js";

const signin = async (req, res) => {
  try {
    const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
    const password = req.body?.password;
    const user = await User.findOne({ email }).select("+hashed_password +salt");
    if (!user || !user.authenticate(password)) {
      return res
        .status(401)
        .send({ error: "Email and password don't match." });
    }
    if (user.isModified("hashed_password") || user.isModified("salt")) {
      await user.save();
    }

    const token = jwt.sign(
      { _id: user._id, role: user.role },
      config.jwtSecret,
      { expiresIn: "24h", algorithm: "HS256" }
    );
    res.cookie("t", token, {
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: config.env === "production" ? "none" : "lax",
      secure: config.env === "production",
    });
    return res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Sign-in failed:", err.message);
    return res.status(500).json({ error: "Could not sign in" });
  }
};

const signout = (req, res) => {
  res.clearCookie("t", {
    sameSite: config.env === "production" ? "none" : "lax",
    secure: config.env === "production",
  });
  return res.status(200).json({
    message: "signed out",
  });
};

const hasAuthorization = (req, res, next) => {
  const profileId = req.profile?._id?.toString?.();
  const authId = req.auth?._id?.toString?.();
  const authorized =
    req.auth?.role === "admin" ||
    Boolean(profileId && authId && profileId === authId);

  if (!authorized) {
    return res.status(403).json({
      error: "User is not authorized",
    });
  }

  return next();
};

export default { signin, signout, hasAuthorization };
