const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  rollNo: String,
  studentName: String,
  subject: String,
  marks: Number,
  teacherId: String,
});

module.exports = mongoose.model("Result", resultSchema);