const express = require("express");
const initialiseDatabase = require("./config/database");
const User = require("./model/user");

const app = express();

const PORT_NUMBER = 5000;

app.use(express.json());

app.post("/signup", async (req, res) => {
  // We can use try/catch to handle error or use express error handling middleware
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.send("New User is created Sucessfully");
  } catch (err) {
    console.log("Error creating a new user");
    res.send("Unable to create a new User");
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
    res.send("Something went wrong");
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
    res.send("something went wrong");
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
    res.send("something went wrong");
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
    res.send("something went wrong");
  }
});

app.patch("/userbyId", async (req, res) => {
  try {
    const id = req.body.id;
    const data = req.body;
    const user = await User.findByIdAndUpdate(id, data, {
      returnDocument: "after",
    });
    if (user) {
      res.send(user);
    } else {
      res.status(404).send("User was not updated - check the id");
    }
  } catch (err) {
    res.send("something went wrong");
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
    res.send("something went wrong");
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
