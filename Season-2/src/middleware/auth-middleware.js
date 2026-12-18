const User = require("../model/user");
const jwt = require("jsonwebtoken");

// Sample code
const adminAuth = (req, res, next) => {
  console.log("Admin auth middleware is checking");
  const token = "Get from request";
  const isAuthorised = token === "abcdef";
  if (!isAuthorised) {
    res.status(401).send("Unaunthorised Admin");
  } else {
    next();
  }
};

// Sample code
const userAuth = (req, res, next) => {
  console.log("User Auth middleware is checking");
  const token = "Get from request";
  const isAuthorised = token === "abcdef";
  if (!isAuthorised) {
    res.status(401).send("Unaunthorised User");
  } else {
    next();
  }
};

const authMiddleware = async (req, res, next) => {
  try {
    const getJwtToken = req.cookies.token;

    if (!getJwtToken) {
      throw new Error("Token is misssing");
    }

    const getTokenEncodedObj = await jwt.verify(getJwtToken, "SecretMessage");

    if (!getTokenEncodedObj) {
      throw new Error("Invalid token");
    }
    const user = await User.findById(getTokenEncodedObj.id);
    req.user = user;
    next();
  } catch (err) {
    res.status(400).send("Something went wrong in token- " + err.message);
  }
};

module.exports = {
  adminAuth,
  userAuth,
  authMiddleware,
};
