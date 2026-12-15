const mongoose = require("mongoose");

const { Schema, model } = mongoose;

const userSchema = new Schema({
  firstName: String,
  lastName: { type: String },
  email: { type: String },
  age: { type: Number },
  gender: { type: String },
});

const User = model("User", userSchema);

module.exports = User;
