const mongoose = require("mongoose");

const assignmentSubmissionSchema = new mongoose.Schema({
  assignmentId: String,
  studentId: String,
  studentName: String,
  fileUrl: String,
  status: {
    type: String,
    default: "Pending",
  },
});

module.exports = mongoose.model(
  "AssignmentSubmission",
  assignmentSubmissionSchema
);