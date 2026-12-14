const express = require("express");
const initialiseDatabase = require("./config/database");
const User = require("./model/user");

const app = express();

const PORT_NUMBER = 5000;

app.post("/signup", async (req, res) => {
  // We can use try/catch to handle error or use express error handling middleware
  try {
    const userObj = {
      firstName: "Sample",
      lastName: "user",
      age: 32,
      gender: "male",
    };

    const newUser = new User(userObj);
    await newUser.save();
    res.send("New User is created Sucessfully");
  } catch (err) {
    console.log("Error creating a new user");
    res.send("Unable to create a new User");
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
