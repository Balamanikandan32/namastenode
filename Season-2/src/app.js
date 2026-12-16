const express = require("express");
const initialiseDatabase = require("./config/database");
const User = require("./model/user");
const { signUpValidation, loginValidation } = require("../utils/validation");
const bcrypt = require("bcrypt");

const app = express();

const PORT_NUMBER = 5000;

app.use(express.json());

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
    console.log("user is", user);

    if (!user) {
      throw new Error("Invalid Creditionals");
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      throw new Error("Invalid Creditionals");
    }
    res.send("Successfull login");
  } catch (err) {
    res.status(400).send("Unable to Login - " + err.message);
  }
});

app.get("/userProfile", async (req, res) => {
  try {
    const { email } = req.query;
    const user = await User.findOne({ email });
    if (user) {
      res.send(user);
    } else {
      res.status(404).send("User not found");
    }
  } catch (err) {
    console.log(err);
    res.status(400).send("Something went wrong");
  }
});

app.get("/users/feed", async (req, res) => {
  try {
    const users = await User.find({});
    if (users.length === 0) {
      res.status(404).send("Users not found");
    } else {
      res.send(users);
    }
  } catch (err) {
    res.status(400).send("something went wrong");
  }
});

app.get("/userbyId", async (req, res) => {
  try {
    const { id } = req.query;
    const user = await User.findById(id);
    if (user) {
      res.send(user);
    } else {
      res.status(404).send("User not found - check the id");
    }
  } catch (err) {
    res.status(400).send("something went wrong");
  }
});

app.delete("/userbyId", async (req, res) => {
  try {
    const { id } = req.query;
    const user = await User.findByIdAndDelete(id);
    if (user) {
      res.send(user);
    } else {
      res.status(404).send("User was not deleted - check the id");
    }
  } catch (err) {
    res.status(400).send("something went wrong");
  }
});

app.patch("/userbyId/:userId", async (req, res) => {
  try {
    const { userId: id } = req.params;
    const data = req.body;

    // API-level-Validation - You can use library like zod, joi or below like custom logic
    // You can also wrap this logic and put into one function. either by caling this fucntion or use as middleware
    const allowed_fields = ["firstname", "lastname", "photourl", "skills"];

    const isValidBody = Object.keys(req.body).every((key) =>
      allowed_fields.includes(key.toLowerCase()),
    );

    if (!isValidBody) {
      throw new Error("Request Body contains additional fields");
    }

    const user = await User.findByIdAndUpdate(id, data, {
      returnDocument: "after",
    });
    if (user) {
      res.send(user);
    } else {
      res.status(404).send("User was not updated - check the id");
    }
  } catch (err) {
    res.status(400).send("something went wrong - " + err.message);
  }
});

app.put("/userbyId", async (req, res) => {
  try {
    const id = req.body.id;
    const data = req.body;
    const user = await User.findByIdAndUpdate(id, data, {
      returnDocument: "after",
      runValidators: true,
    });
    if (user) {
      res.send(user);
    } else {
      res.status(404).send("User was not found");
    }
  } catch (err) {
    res.status(400).send("something went wrong");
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
