const router = require("express").Router();
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");
const mongoose = require('mongoose');
const Lodging = mongoose.model('lodging');

router.post("/lodging", async (req, res) => {
  try {
    flag = 0;
    const data = await Lodging.find();
    if (data){
      for (let i=0; i<data.length; i++) {
        if(data[i].createdDate == req.body.createdDate && data[i].trackingID == req.body.trackingID) {
          flag = 1;
          break;
        }
      }
    }
    let trackingID = req.body.trackingID
    let createdDate = req.body.createdDate
    let hotelName = req.body.hotelName
    let hotelAddress = req.body.hotelAddress
    let roomNumber = req.body.roomNumber
    let nightlyRate = req.body.nightlyRate
    let checkInDate = req.body.checkInDate
    let checkOutDate = req.body.checkOutDate
    if(!flag){
      let newLodging = new Lodging({
        trackingID,
        createdDate,
        hotelName,
        hotelAddress,
        roomNumber,
        nightlyRate,
        checkInDate,
        checkOutDate
      });
      let saveResult = await newLodging.save();
      res.json("success");
    } else {
      res.json("already");
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
