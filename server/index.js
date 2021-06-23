const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

mongoose.connect(
  process.env.MONGODB_CONNECTION_STRING,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true,
  },
  (err) => {
    if (err) throw err;
    console.log("MongoDB connection established");
  }
);

require('./models/dailyTrackingModel');
require('./models/timesheetModel');
require('./models/lodgingModel');
require('./models/joborderModel');

const app = express();
app.use(express.json());
app.use(cors());
app.use("/proresponse", require("./routes/dailyTracking"));
app.use("/proresponse", require("./routes/timesheet"));
app.use("/proresponse", require("./routes/lodging"));
app.use("/proresponse", require("./routes/joborder"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`The server has started on port: ${PORT}`));

