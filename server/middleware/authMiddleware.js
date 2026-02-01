const jwt = require("jsonwebtoken");
const User = require("../models/User.js");
const dotenv = require("dotenv");
dotenv.config();

async function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "No authorization header" });
  const token = authHeader.split(" ")[1];
  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(data.id);
    if (!user) return res.status(401).json({ error: "User not found" });
    req.user = { id: user.id, username: user.username };
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
}

module.exports = auth;
