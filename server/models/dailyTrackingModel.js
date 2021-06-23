const mongoose = require("mongoose");

const dailyTrackingSchema = new mongoose.Schema({
  // _id: {type: mongoose.Schema.ObjectId},
  name: { type: String },
  presence: {type: Boolean},
  reason: {type: String},
  day: { type: String },
});

module.exports = DailyTracking = mongoose.model("dailyTracking", dailyTrackingSchema);
