import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    console.log("LOGIN ATTEMPT:", username, password);

    /* ===============================
       ADMIN LOGIN (HARDCODED)
    =============================== */
    if (username === "admin" && password === "admin") {
      const token = jwt.sign(
        { role: "ADMIN", username: "admin" },
        "secretkey",
        { expiresIn: "1d" }
      );

      return res.status(200).json({
        role: "ADMIN",
        token
      });
    }

    /* ===============================
       STAFF LOGIN (DB)
    =============================== */
    const user = await User.findOne({ username, role: "STAFF" });

    console.log("STAFF FROM DB:", user);

    if (!user) {
      return res.status(401).json({
        message: "Invalid username or password"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("PASSWORD MATCH:", isMatch);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid username or password"
      });
    }

    const token = jwt.sign(
      {
        role: "STAFF",
        username: user.username,
        staffId: user._id
      },
      "secretkey",
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      role: "STAFF",
      token,
      staff: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return res.status(500).json({
      message: "Login failed"
    });
  }
};
