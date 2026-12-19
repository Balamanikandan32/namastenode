const mongoose = require("mongoose");

const { Schema, model } = mongoose;

const connectionRequestSchema = new Schema(
  {
    fromUserId: { type: Schema.Types.ObjectId, required: true },
    toUserId: { type: Schema.Types.ObjectId, required: true },
    status: {
      type: String,
      enum: {
        values: ["interested", "ignored"],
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
