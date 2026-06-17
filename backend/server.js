const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Student = require("./models/Student");
const Teacher = require("./models/Teacher");
const Leave = require("./models/Leave");
const Assignment = require("./models/Assignment");
const AssignmentSubmission = require("./models/AssignmentSubmission");
const Calendar = require("./models/Calendar");
const Result = require("./models/Result");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI, {
    family: 4,
  })
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Server Running");
});



// ================= STUDENTS =================

app.post("/students", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json(error);
  }
});

app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json(error);
  }
});

app.get("/students/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.json(student);
});

app.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);

  res.json({
    message: "Student deleted successfully",
  });
});

app.put("/students/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    Object.assign(student, req.body);

    if (req.body.attendance) {
      const subject = req.body.subject;

      if (!student.attendanceStats[subject]) {
        student.attendanceStats[subject] = {
          present: 0,
          absent: 0,
        };
      }

      if (req.body.attendance === "Present") {
        student.attendanceStats[subject].present++;
      }

      if (req.body.attendance === "Absent") {
        student.attendanceStats[subject].absent++;
      }

      student.notifications.push(
        `${subject}: Attendance marked as ${req.body.attendance}`
      );
    }

    await student.save();

    res.json(student);
  } catch (error) {
    res.status(500).json(error);
  }
});
app.put("/student/:id/payment", async (req, res) => {
  try {
    const { amount, method, screenshot } = req.body;

    const student = await Student.findById(req.params.id);

    student.feePayments.push({
      amount,
      method,
      screenshot,
      status: "Pending",
      date: new Date().toLocaleDateString(),
    });

    await student.save();

    res.json({
      message: "Payment request submitted",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});
app.put("/student/:id/approve-payment", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    const payment = student.feePayments.find(
      (p) => p.status === "Pending"
    );

    if (!payment) {
      return res.json({
        message: "No pending payment",
      });
    }

    payment.status = "Approved";
console.log("Payment Amount:", payment.amount);
    student.paid += payment.amount;
    student.pending -= payment.amount;

    await student.save();

    res.json({
      message: "Payment Approved",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});




// ================= TEACHERS =================

app.get("/teachers", async (req, res) => {
  const teachers = await Teacher.find();
  res.json(teachers);
});
app.post("/teachers", async (req, res) => {
  console.log(req.body);

  const teacher = new Teacher(req.body);
  await teacher.save();

  res.json(teacher);
});
app.get("/teachers/:id", async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    if (!teacher) {
      return res.status(404).json({
        message: "Teacher not found",
      });
    }

    res.json(teacher);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});


// ================= NOTIFICATIONS =================

app.put("/send-notification/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    student.notifications.push(req.body.message);

    await student.save();

    res.json({
      success: true,
      message: "Notification Sent",
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

app.put("/clear-notifications/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);

  student.notifications = [];

  await student.save();

  res.json({
    message: "Notifications cleared",
  });
});



// ================= LEAVE =================

app.post("/leave", async (req, res) => {
  try {
    const leave = await Leave.create(req.body);

    res.json(leave);
  } catch (error) {
    res.status(500).json(error);
  }
});

app.get("/leave", async (req, res) => {
  const leaves = await Leave.find();
  res.json(leaves);
});

app.delete("/leave/clear", async (req, res) => {
  await Leave.deleteMany({});

  res.json({
    message: "All leave requests deleted",
  });
});

app.put("/leave/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    const student = await Student.findOne({
      rollNo: leave.rollNo,
    });

    if (student) {
      student.notifications.push(
        `Your leave request for ${leave.subject} was ${status}`
      );

      await student.save();
    }

    res.json(leave);
  } catch (error) {
    res.status(500).json(error);
  }
});

app.put("/leave/:id/approve", async (req, res) => {
  try {
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status: "Approved" },
      { new: true }
    );

    await Student.findOneAndUpdate(
      { rollNo: leave.rollNo },
      {
        $push: {
          notifications:
            "✅ Your leave request has been approved",
        },
      }
    );

    res.json(leave);
  } catch (error) {
    res.status(500).json(error);
  }
});

app.put("/leave/:id/reject", async (req, res) => {
  try {
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status: "Rejected" },
      { new: true }
    );

    await Student.findOneAndUpdate(
      { rollNo: leave.rollNo },
      {
        $push: {
          notifications:
            "❌ Your leave request has been rejected",
        },
      }
    );

    res.json(leave);
  } catch (error) {
    res.status(500).json(error);
  }
});



// ================= ASSIGNMENTS =================

app.post("/assignments", async (req, res) => {
  const assignment = await Assignment.create(req.body);

  res.json(assignment);
});

app.get("/assignments", async (req, res) => {
  const assignments = await Assignment.find();

  res.json(assignments);
});



// ================= ASSIGNMENT SUBMISSIONS =================

app.post("/assignment-submission", async (req, res) => {
  const submission =
    await AssignmentSubmission.create(req.body);

  res.json(submission);
});

app.get("/assignment-submission", async (req, res) => {
  const submissions =
    await AssignmentSubmission.find();

  res.json(submissions);
});

app.put("/assignment-submission/:id", async (req, res) => {
  const submission =
    await AssignmentSubmission.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      {
        new: true,
      }
    );

  res.json(submission);
});
app.get("/calendar", async (req, res) => {
  const events = await Calendar.find();
  res.json(events);
});
app.post("/calendar", async (req, res) => {
  const event = await Calendar.create(req.body);
  res.json(event);
});
app.post("/results", async (req, res) => {
  const result = new Result(req.body);

  await result.save();

  res.json(result);
});
app.get("/results/:rollNo", async (req, res) => {
  const results = await Result.find({
    rollNo: req.params.rollNo,
  });

  res.json(results);
});



// ================= START SERVER =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});