const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema({
  studentName: String,
  rollNo: String,
  reason: String,
  teacherId: String, // add this

  status: {
    type: String,
    default: "Pending",
  },
});

module.exports = mongoose.model("Leave", leaveSchema);