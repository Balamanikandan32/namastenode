const express = require("express");
const bcrypt = require("bcrypt");
const {
  signUpValidation,
  loginValidation,
  forgotPasswordValidation,
} = require("../utils/validation");
const User = require("../model/user");
const { authMiddleware } = require("../middleware/auth-middleware");

const router = express.Router();

router.post("/signup", async (req, res) => {
  // We can use try/catch to handle error or use express error handling middleware
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      age,
      gender,
      photoURL,
      skills,
    } = req.body;

    // API-level-Validation - You can use library like zod, joi or below like custom logic
    // You can call this function as like below or use as middleware
    signUpValidation(req);

    // Encrypt the password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      age,
      gender,
      photoURL,
      skills,
    });
    await newUser.save();
    res.send("New User is created Sucessfully");
  } catch (err) {
    console.log("Error creating a new user");
    res.status(400).send("Unable to create a new User - " + err.message);
  }
});

router.post("/login", loginValidation, async (req, res) => {
  try {
    const { email, password } = req.body;
    // Check whether the user is sign up or not
    const user = await User.findOne({ email });

    if (!user) {
      throw new Error("Invalid Creditionals");
    }

    const isValidPassword = await user.validatePassword(password);

    if (!isValidPassword) {
      throw new Error("Invalid Creditionals");
    }

    const jwtToken = await user.getJWTToken();
    res.cookie("token", jwtToken, {
      expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // cookie will be removed after 7 days
    });
    res.send({ message: "Sucessfull Login", token: jwtToken });
  } catch (err) {
    res.status(400).send("Unable to Login - " + err.message);
  }
});

router.post("/logout", (req, res) => {
  // as the our application is very small and we didnot store any information
  // so we simply remove the token from cookie and send the response
  // Usually in logout we try to clean up all the user related things and then send the repsonse

  res.cookie("token", null, {
    expires: new Date(Date.now()), // or new Date(0)
  });

  // Use like above one or below to remove the cookie
  // res.clearCookie("token");

  res.send("Sucesssfully Logout");
});

router.post("/forgot-password", async (req, res) => {
  try {
    const isValidationPass = forgotPasswordValidation(req, res);
    if (!isValidationPass) return;

    const { email, resetPassword } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const hashedPassword = await user.hashPassword(resetPassword);
    user["password"] = hashedPassword;
    await user.save();
    res.send("Password was reset successfully");
  } catch (err) {
    console.log(err);
    res.status(400).send("something went wrong - " + err.message);
  }
});

module.exports = router;
