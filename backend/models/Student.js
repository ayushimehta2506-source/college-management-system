const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  course: String,
  rollNo: String,
  password: String,
  semester: String,

  dob: String,
  phone: String,
  email: String,
  address: String,
  image: String,

  subjects: {
    type: [String],
    default: [],
  },

  attendance: String,

  attendanceStats: {
    type: Object,
    default: {},
  },

  results: [
    {
      subject: String,
      marks: Number,
    },
  ],

  total: {
  type: Number,
  default: 50000,
},
paid: {
  type: Number,
  default: 0,
},
pending: {
  type: Number,
  default: 50000,
},
  feePayments: [
    {
      amount: Number,
      method: String, // Cash / Online
      screenshot: String,
      status: {
        type: String,
        default: "Pending",
      },
      date: String,
    },
  ],

  notifications: {
    type: [String],
    default: [],
  },
});

module.exports = mongoose.model("Student", studentSchema);