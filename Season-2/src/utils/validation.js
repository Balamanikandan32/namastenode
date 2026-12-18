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

const forgotPasswordValidation = (req, res) => {
  try {
    if (!req.body) {
      throw new Error("Undefined data in request body");
    }
    const { email, resetPassword } = req.body;

    const allowed_fields = ["email", "resetpassword"];

    const isValidBody = Object.keys(req.body).every((key) =>
      allowed_fields.includes(key.toLowerCase()),
    );

    if (!isValidBody) {
      throw new Error("Additonal fields has been sent in body");
    } else if (!email || !resetPassword) {
      throw new Error("Required Field is missing");
    } else if (!validator.isEmail(email)) {
      throw new Error("Invalid credentials ---s");
    } else if (!validator.isStrongPassword(resetPassword)) {
      throw new Error("Please provide a strong password");
    }
    return true;
  } catch (err) {
    res.status(400).send("Validation error - " + err.message);
    return false;
  }
};

const updateProfileValidation = (req) => {
  if (!req.body) {
    throw new Error("Undefined data in request body");
  }

  const allowed_fields = ["firstname", "lastname", "photourl", "skills"];

  const isValidBody = Object.keys(req.body).every((key) =>
    allowed_fields.includes(key.toLowerCase()),
  );

  // You can do lot more checks based on requirements
  // Check the skills does not exceed more than 10, check the phtotourl contains correct url format, ...
  if (!isValidBody) {
    throw new Error("Additonal fields has been sent in body");
  }
};

module.exports = {
  signUpValidation,
  loginValidation,
  forgotPasswordValidation,
  updateProfileValidation,
};
