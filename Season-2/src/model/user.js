const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const { Schema, model } = mongoose;

const userSchema = new Schema(
  {
    firstName: { type: String, required: true, minLength: 3, maxLength: 30 },
    lastName: { type: String },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: { type: String, required: true },
    age: { type: Number, min: 18 },
    gender: {
      type: String,
      required: true,
      validate(value) {
        const allowedValue = ["male", "female", "other"];
        if (!allowedValue.includes(value.toLowerCase())) {
          throw new Error("Invalid gender type");
        }
      },
    },
    photoURL: {
      type: String,
      default:
        "https://img.magnific.com/premium-vector/man-professional-business-casual-young-avatar-icon-illustration_1277826-630.jpg",
    },
    skills: { type: [String] },
  },
  { timestamps: true },
);

// mongoose Schema methods(avaiable to instance of this model)
userSchema.methods.validatePassword = async function (userPassword) {
  // this refer to the instance(i.e document)
  const isValidPassword = await bcrypt.compare(userPassword, this.password);
  return isValidPassword;
};

userSchema.methods.getJWTToken = async function () {
  const jwtToken = await jwt.sign({ id: this._id }, "SecretMessage", {
    expiresIn: "7d",
  });
  return jwtToken;
};

userSchema.methods.hashPassword = async function (userEnterPassword) {
  const hashedPassword = await bcrypt.hash(userEnterPassword, 10);
  return hashedPassword;
};

const User = model("User", userSchema);

module.exports = User;
