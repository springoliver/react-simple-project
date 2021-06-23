const router = require("express").Router();
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");
const mongoose = require('mongoose');
const Timesheet = mongoose.model('timesheet');

router.post("/timesheet", async (req, res) => {
  try {
    flag = 0;
    const data = await Timesheet.find();
    if (data){
      for (let i=0; i<data.length; i++) {
        if(data[i].timesheetDate == req.body.timesheetDate) {
          flag = 1;
          break;
        }
      }
    }
    let timesheetDate= req.body.timesheetDate
    let timesheetNumber= req.body.timesheetNumber
    let jobNumber= req.body.jobNumber
    let customer= req.body.customer
    let jobsiteNumber= req.body.jobsiteNumber
    let jobAddress= req.body.jobAddress
    let supervisor= req.body.supervisor
    let timeStart= req.body.timeStart
    let timeEnd= req.body.timeEnd
    let timeBreak= req.body.timeBreak
    let timeTotal= req.body.timeTotal
    if(!flag){
      let newTimesheet = new Timesheet({
        timesheetDate,
        timesheetNumber,
        jobNumber,
        customer,
        jobsiteNumber,
        jobAddress,
        supervisor,
        timeStart,
        timeEnd,
        timeBreak,
        timeTotal
      });
      let saveResult = await newTimesheet.save();
      res.json("success");
    } else {
      res.json("already");
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
