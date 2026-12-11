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

module.exports = {
  adminAuth,
  userAuth,
};
