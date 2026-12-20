const express = require("express");
const { authMiddleware } = require("../middleware/auth-middleware");
const ConnectionRequest = require("../model/connection-request");
const User = require("../model/user");

const router = express.Router();

router.post("/send/:status/:toUserId", authMiddleware, async (req, res) => {
  try {
    const fromUserId = req.user._id;
    const { status, toUserId } = req.params;

    // though when we specify random status in request url status params, the connection request scheme caught and does not allow to insert the document. either you can do like the below validation or not required as schema caught that issue.
    const accepted_status_value = ["interested", "ignored"];
    if (!accepted_status_value.includes(status)) {
      throw new Error("Invalid status type");
    }

    // Check whether the toUserId is valid and present in  User collection, if not you're not allowed to sent connection request
    const toUser = await User.findById(toUserId);
    if (!toUser) {
      throw new Error("Invalid connection to the user");
    }

    //check whether the fromUserId and toUserId are same, if so then you're not allowed to sent connection request
    if (fromUserId.equals(toUserId)) {
      throw new Error("Invalid connection request to same id");
    }

    // Check whether the connection request is already exist
    const isConnectionExist = await ConnectionRequest.findOne({
      $or: [
        { fromUserId, toUserId },
        { fromUserId: toUserId, toUserId: fromUserId },
      ],
    });

    if (isConnectionExist) {
      throw new Error("Connection Request already exist");
    }

    const connectionRequest = new ConnectionRequest({
      fromUserId,
      toUserId,
      status,
    });

    await connectionRequest.save();
    res.send("connection request succesfull");
  } catch (err) {
    res.status(400).send("Something went wrong - " + err.message);
  }
});

router.post(
  "/review/:status/:requestedId",
  authMiddleware,
  async (req, res) => {
    try {
      const loggedInuserId = req.user.id;
      const { status, requestedId } = req.params;
      // check the status value the user can either accept or rejected their connection request
      // so the status can have only either of one of the below array value
      const accepted_status_value = ["accepted", "rejected"];

      if (!accepted_status_value.includes(status)) {
        throw new Error("Invalid status value");
      }

      const connectionRequest = await ConnectionRequest.findOne({
        toUserId: loggedInuserId,
        _id: requestedId,
        status: "interested",
      });

      if (!connectionRequest) {
        throw new Error("Connection Request not found");
      }

      connectionRequest.status = status;
      await connectionRequest.save();

      res.send("Connection Requested " + status);
    } catch (err) {
      res.status(400).send("Something went wrong - " + err.message);
    }
  },
);

module.exports = router;
