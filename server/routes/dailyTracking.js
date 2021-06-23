const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");
const mongoose = require('mongoose');
const DailyTracking = mongoose.model('dailyTracking');

router.post("/dailyTracking", async (req, res) => {
  try {
    let ts = Date.now();
    let date_ob = new Date(ts);
    let date = date_ob.getDate();
    let month = date_ob.getMonth() + 1;
    let year = date_ob.getFullYear();
    let day = year + '-' + month + '-' + date;
    flag = 0;
    const data = await DailyTracking.find();
    if (data){
      for (let i=0; i<data.length; i++) {
        if(data[i].day == day) {
          flag = 1;
          break;
        }
      }
    }
    if(!flag){
      for (let i=0; i<req.body.length; i++) {
        let employee = req.body[i];
        let name = '';
        if(employee.FirstName)
          name = employee.FirstName + ' ';
        if(employee.LastName)
          name = name + employee.LastName;
        let presence = employee.working;
        let reason = employee.note;
        let newDailyTracking = new DailyTracking({
          // _id: mongoose.Types.ObjectId(),
          name,
          presence,
          reason,
          day,
        });
        let saveResult = await newDailyTracking.save();
      }
      res.json("success");
    } else {
      res.json("already");
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
