const mongoose = require("mongoose");

const lodgingSchema = new mongoose.Schema({
  trackingID: { type: String },
  createdDate: { type: String },
  hotelName: { type: String },
  hotelAddress: { type: String },
  roomNumber: { type: String },
  nightlyRate: { type: String },
  checkInDate: { type: String },
  checkOutDate: { type: String }
});

module.exports = Lodging = mongoose.model("lodging", lodgingSchema);
