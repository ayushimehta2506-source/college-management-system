const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema({
  title: String,
  subject: String,
  dueDate: String,
  teacherId: String,
  teacherName: String,
  course: String,
  semesters: [String],
  assignedStudents: [String],
});
module.exports = mongoose.model(
  "Assignment",
  assignmentSchema
);