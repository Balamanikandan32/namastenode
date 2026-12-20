const mongoose = require("mongoose");

const { Schema, model } = mongoose;

const connectionRequestSchema = new Schema(
  {
    fromUserId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "User", //References to the User Collection
    },
    toUserId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "User", //References to the User Collection
    },
    status: {
      type: String,
      enum: {
        values: ["interested", "ignored", "accepted", "rejected"],
        message: `{VALUE} is incorrect status type`,
      },
      required: true,
    },
  },
  { timestamps: true },
);

// Compounding index
connectionRequestSchema.index({ fromUserId: 1, toUserId: 1 });

const ConnectionRequest = model("connectionRequest", connectionRequestSchema);

module.exports = ConnectionRequest;
