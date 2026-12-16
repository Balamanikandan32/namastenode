const validator = require("validator");

const signUpValidation = (req) => {
  // Use any external library or custom validation like below
  const allowed_fields = [
    "firstname",
    "lastname",
    "email",
    "password",
    "age",
    "gender",
    "photourl",
    "skills",
  ];

  const isValidBody = Object.keys(req.body).every((key) =>
    allowed_fields.includes(key.toLowerCase()),
  );

  if (!isValidBody) {
    throw new Error("Request Body contains additional fields");
  }

  const { firstName, lastName, email, password } = req.body;

  // Similar to this you can add your validation logic for every field based on the requirement.
  if (!firstName) {
    throw new Error("First Name Field is required");
  } else if (!email || !password) {
    throw new Error("Email and password Field is required");
  } else if (!validator.isEmail(email)) {
    throw new Error("Invalid Email");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("Please Provide a strong password");
  }
};

// This is for exmaple of using this as middleware
const loginValidation = (req, res, next) => {
  try {
    if (!req.body) {
      throw new Error("Request body is missing");
    }
    const { email, password } = req.body;
    const allowed_fields = ["email", "password"];

    const isValidBody = Object.keys(req.body).every((key) =>
      allowed_fields.includes(key.toLowerCase()),
    );

    if (!isValidBody) {
      throw new Error("Request Body contains additional fields");
    }

    if (!email || !password) {
      throw new Error("Email and Password Field is required");
    } else if (!validator.isEmail(email)) {
      throw new Error("Invalid Email");
    }
    next();
  } catch (err) {
    res.status(400).send("Validation error - " + err.message);
  }
};

module.exports = {
  signUpValidation,
  loginValidation,
};
