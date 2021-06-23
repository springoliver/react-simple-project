const router = require("express").Router();
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");
const mongoose = require('mongoose');
const Joborder = mongoose.model('joborder');

router.post("/joborder", async (req, res) => {
  try {
    let PoNumber = req.body.PoNumber
    let CustomerName = req.body.CustomerName
    let JobSiteName = req.body.JobSiteName
    let Event = req.body.Event
    let JobAddress = req.body.JobAddress
    let PRSreference = req.body.PRSreference
    let Supervisor = req.body.Supervisor

    let newJoborder = new Joborder({
      PoNumber,
      CustomerName,
      JobSiteName,
      Event,
      JobAddress,
      PRSreference,
      Supervisor,
    });
    let saveResult = await newJoborder.save();
    res.json("success");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
