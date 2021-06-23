const mongoose = require("mongoose");

const timesheetSchema = new mongoose.Schema({
  timesheetDate: { type: String },
  timesheetNumber: { type: String },
  jobNumber: { type: String },
  customer: { type: String },
  jobsiteNumber: { type: String },
  jobAddress: { type: String },
  supervisor: { type: String },
  timeStart: { type: String },
  timeEnd: { type: String },
  timeBreak: { type: String },
  timeTotal: { type: String }
});

module.exports = Timesheet = mongoose.model("timesheet", timesheetSchema);
