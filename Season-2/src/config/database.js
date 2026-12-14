const mongoose = require("mongoose");

const initialiseDataBase = async () => {
  try {
    // MongoDB automatically creates the database if it doesn't exist when the first document is inserted.
    await mongoose.connect(
      "mongodb+srv://NamasteNode:Bbx9NoOTJtcMUbbl@namastenode.v5xnedh.mongodb.net/season2",
    );
    console.log("Database connection is established");
  } catch (err) {
    console.log("Database is not connected");
    throw err;
  }
};

module.exports = initialiseDataBase;
