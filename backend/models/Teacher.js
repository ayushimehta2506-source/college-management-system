const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
  name: String,
  teacherId: String,
  department: String,
  semesters: [String],
  subjects: [String],
  email: String,
  phone: String,
  qualification: String,
  experience: String,
  image: String,
});

module.exports = mongoose.model(
  "Teacher",
  teacherSchema
);