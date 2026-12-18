const express = require("express");
const initialiseDatabase = require("./config/database");
const User = require("./model/user");
const { signUpValidation, loginValidation } = require("../utils/validation");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const { authMiddleware } = require("./middleware/auth-middleware");

const app = express();

const PORT_NUMBER = 5000;

app.use(express.json());
app.use(cookieParser());

app.post("/signup", async (req, res) => {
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

app.post("/login", loginValidation, async (req, res) => {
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

app.get("/getUserProfile", authMiddleware, async (req, res) => {
  try {
    res.send(req.user);
  } catch (err) {
    res.status(400).send("Something went wrong - " + err.message);
  }
});

app.post("/sendConnectionRequest", authMiddleware, async (req, res) => {
  try {
    const { firstName } = req.user;
    res.send(`${firstName} is sending connection request`);
  } catch (err) {
    res.status(400).send("Somethign went wrong - " + err.message);
  }
});

initialiseDatabase()
  .then(() => {
    app.listen(PORT_NUMBER, () => {
      console.log(`The server is listen on the Port Number ${PORT_NUMBER}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });
