const express = require("express");
const { authMiddleware } = require("../middleware/auth-middleware");
const { updateProfileValidation } = require("../utils/validation");

const router = express.Router();

router.get("/profile", authMiddleware, async (req, res) => {
  try {
    res.send(req.user);
  } catch (err) {
    res.status(400).send("Something went wrong - " + err.message);
  }
});

router.patch("/profile/edit", authMiddleware, async (req, res) => {
  try {
    updateProfileValidation(req);

    // I get the loggedIn user details from req.user because the authMiddleware attached it
    const user = req.user;

    Object.keys(req.body).map((key) => (user[key] = req.body[key]));
    await user.save();
    res.json({ message: "Sucessfully updated the user profile", data: user });
  } catch (err) {
    res.status(400).send("Something went wrong - " + err.message);
  }
});

module.exports = router;
