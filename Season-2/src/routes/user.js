const express = require("express");
const { authMiddleware } = require("../middleware/auth-middleware");
const ConnectionRequest = require("../model/connection-request");

const router = express.Router();

// As this is the sample api. In production level application these api logic is completely different and use complex algorithm to obtain the result

// Get the user's connection received(connection request)
router.get("/connections/received", authMiddleware, async (req, res) => {
  try {
    const loggedInuserId = req.user._id;

    // to user must be you nd stsus must be interested
    // Get the list of person sending connection request to you(loggedInuser) of status interested(interested means sending connection request, the person can also ignored you so that ignored record no need to show in the connection received api)
    const connectionReceivedList = await ConnectionRequest.find({
      toUserId: loggedInuserId,
      status: "interested",
    })
      .select("-toUserId -status -updatedAt -__v")
      .populate("fromUserId", ["_id", "firstName", "lastName", "photoURL"]);

    if (!connectionReceivedList) {
      throw new Error("Invalid request");
    } else if (connectionReceivedList.length === 0) {
      return res.json({
        message: "No Active Connection Received as of now",
        data: [],
        totalCount: 0,
      });
    }

    res.json({
      message: "Connection Received List",
      data: connectionReceivedList,
      totalCount: connectionReceivedList.length,
    });
  } catch (err) {
    res.status(400).send("Something went wrong - " + err.message);
  }
});

// get the user's connections
router.get("/connections", authMiddleware, async (req, res) => {
  try {
    const loggedInUserId = req.user._id;

    const userConnections = await ConnectionRequest.find({
      $or: [
        { fromUserId: loggedInUserId, status: "accepted" },
        { toUserId: loggedInUserId, status: "accepted" },
      ],
    })
      .populate("fromUserId", ["_id", "firstName", "lastName", "photoURL"])
      .populate("toUserId", ["_id", "firstName", "lastName", "photoURL"]);

    if (!userConnections) {
      throw new Error("Invalid request");
    } else if (userConnections.length === 0) {
      return res.json({ message: "No connection", data: [], totalCount: 0 });
    }

    const data = userConnections.map((item) => {
      if (loggedInUserId.toString() === item.fromUserId._id.toString()) {
        return item.toUserId;
      }
      return item.fromUserId;
    });

    res.json({
      message: "Connections",
      data,
      totalCount: userConnections.length,
    });
  } catch (err) {
    res.status(400).send("Somehting went wrong - " + err.message);
  }
});

module.exports = router;
