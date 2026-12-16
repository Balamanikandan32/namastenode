const mongoose = require("mongoose");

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

const User = model("User", userSchema);

module.exports = User;
