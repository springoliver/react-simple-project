const mongoose = require("mongoose");

const joborderSchema = new mongoose.Schema({
  PoNumber: { type: String },
  CustomerName: { type: String },
  JobSiteName: { type: String },
  Event: { type: String },
  JobAddress: { type: String },
  PRSreference: { type: String },
  Supervisor: { type: String },
});

module.exports = Joborder = mongoose.model("joborder", joborderSchema);
