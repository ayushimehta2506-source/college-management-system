
import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  getNotifications,
  saveNotifications,
} from "../data/notifications";
const API_URL = "https://college-management-backend-92p0.onrender.com";

function StudentDashboard() {
  const [page, setPage] = useState("dashboard");
  const [unreadCount, setUnreadCount] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [leaveReason, setLeaveReason] = useState("");
  const [teachers, setTeachers] = useState([]);
const [selectedTeacher, setSelectedTeacher] =
  useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [assignments, setAssignments] = useState([]);
  const [events, setEvents] = useState([]);
const [selectedFile, setSelectedFile] = useState(null);

  const [showQR, setShowQR] = useState(false);
const [selectedPaymentFile, setSelectedPaymentFile] = useState(null);
const calendarEvents =
  JSON.parse(
    localStorage.getItem("calendarEvents")
  ) || [];

  
  
  const [student, setStudent] = useState({
    name: "Ayushi Mehta",
    rollNo: "2026001",
    course: "BCA",
    semester: "4",
    dob: "15 Aug 2005",
    phone: "9876543210",
    email: "ayushi@gmail.com",
      notifications:[],


    attendanceStats: {
  present: 0,
  absent: 0,
},
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
    results: [],
  });
  
  useEffect(() => {
  fetch("https://college-management-backend-92p0.onrender.com/students")
    .then((res) => res.json())
    .then((data) => {
      

const loggedInRollNo =
  localStorage.getItem("studentRollNo");

const currentStudent = data.find(
  (s) => String(s.rollNo) === String(loggedInRollNo)
);
console.log(currentStudent);

      if (currentStudent) {
  setStudent(currentStudent);

  const count = currentStudent.notifications
    ? currentStudent.notifications.length
    : 0;
console.log("Notifications from DB:", currentStudent.notifications);
console.log("Count:", currentStudent.notifications?.length);
  setUnreadCount(count);
}
    });
}, []);
useEffect(() => {
  const fetchStudent = async () => {
    const res = await fetch("https://college-management-backend-92p0.onrender.com/students");
    const data = await res.json();

    const loggedInRollNo =
  localStorage.getItem("studentRollNo");

const currentStudent = data.find(
  (s) => s.rollNo === loggedInRollNo
);
console.log("Roll No from localStorage:", loggedInRollNo);
console.log("Found Student:", currentStudent);
    console.log("STUDENT:", currentStudent);
console.log("FOUND STUDENT:", currentStudent);
console.log("NOTIFICATIONS:", currentStudent?.notifications);

    if (currentStudent) {
  const updatedStudent = {
    ...currentStudent,

    email:
      currentStudent.email ||
      `${currentStudent.name
        .toLowerCase()
        .replace(/\s/g, "")}@gmail.com`,

    phone:
      currentStudent.phone ||
      `98${Math.floor(
        10000000 + Math.random() * 90000000
      )}`,
  };

  setStudent(updatedStudent);

  setUnreadCount(
    updatedStudent?.notifications?.length || 0
  );
}
  };
fetchStudent();
  const interval = setInterval(fetchStudent, 3000);

  return () => clearInterval(interval);
}, []);
useEffect(() => {
  fetch("https://college-management-backend-92p0.onrender.com/calendar")
    .then((res) => res.json())
    .then((data) => setEvents(data));
}, []);
useEffect(() => {
  fetch("https://college-management-backend-92p0.onrender.com/teachers")
    .then((res) => res.json())
    .then((data) => setTeachers(data));
}, []);
const subjectTeachers = [];

student?.subjects?.forEach((subject) => {
  const teacher = teachers.find((t) =>
    t.subjects?.includes(subject)
  );

  if (teacher) {
    subjectTeachers.push({
      subject,
      teacherName: teacher.name,
      teacherId: teacher.teacherId,
    });
  }
});
useEffect(() => {
  fetch(`${API_URL}/assignments`)
    .then((res) => res.json())
    .then((data) => {
      const filtered = data.filter(
  (a) =>
    a.assignedStudents?.includes(
      student.rollNo
    )
);
      setAssignments(filtered);
    });
}, [student]);
const present =
  student.attendanceStats?.present || 0;

const absent =
  student.attendanceStats?.absent || 0;

const total = present + absent;

const attendancePercentage =
  total > 0
    ? Math.round((present / total) * 100)
    : 0;
console.log("Student Data:", student);
console.log("Notifications:", student.notifications);
console.log(student.notifications);
console.log(unreadCount);
const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};
console.log("Unread:", unreadCount);
console.log("Notifications:", student.notifications);
console.log("Student in render:", student);
console.log("Notifications:", student?.notifications);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      {/* Sidebar */}

      <aside
        style={{
          width: "250px",
          background: "#1e293b",
          color: "white",
          padding: "20px",
        }}
      >
        <h2>Student Portal</h2>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
          }}
        >
          <li onClick={() => setPage("dashboard")}>
  🚀 Dashboard
</li>

<li onClick={() => setPage("profile")}>
  👤 Profile
</li>

<li onClick={() => setPage("assignments")}>
  📝 Assignments
</li>

<li onClick={() => setPage("attendance")}>
  📊 Attendance
</li>

<li onClick={() => setPage("results")}>
  🏆 Results
</li>

<li onClick={() => setPage("notifications")}>
  🔔 Notifications
</li>

<li onClick={() => setPage("idcard")}>
  🪪 ID Card
</li>

<li onClick={() => setPage("calendar")}>
  📅 Academic Calendar
</li>

<li onClick={() => setPage("fees")}>
  💳 Fees
</li>

<li onClick={() => setPage("timetable")}>
  ⏰ Timetable
</li>

<li onClick={() => setPage("feedback")}>
  💬 Feedback
</li>

<li onClick={() => setPage("leave")}>
  📩 Leave Request
</li>
        </ul>
      </aside>

      {/* Main Content */}

      <main
        style={{
          flex: 1,
          padding: "30px",
        }}
      >
        {/* Dashboard */}

        {page === "dashboard" && (
  <>
    {/* Hero Section */}
    <div
      style={{
        background:
          "linear-gradient(135deg,#2563eb,#7c3aed,#ec4899)",
        borderRadius: "25px",
        padding: "35px",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "25px",
        boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
      }}
    >
      <div>
        <h1 style={{ margin: 0 }}>
          Welcome Back 👋
        </h1>

        <h2>{student.name}</h2>

        <p>
          🎓 {student.course} | Semester{" "}
          {student.semester}
        </p>
      </div>

      <img
        src={`https://ui-avatars.com/api/?name=${student.name}&background=ffffff&color=2563eb&size=200`}
        alt=""
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          border: "4px solid white",
        }}
      />
    </div>

    {/* Stats */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(220px,1fr))",
        gap: "20px",
        marginBottom: "25px",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
        }}
      >
        <h1>📚</h1>
        <h2>{student.subjects?.length || 0}</h2>
        <p>Subjects</p>
      </div>

      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
        }}
      >
        <h1>💰</h1>
        <h2>₹{student.paid || 0}</h2>
        <p>Fees Paid</p>
      </div>

      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
        }}
      >
        <h1>⏳</h1>
        <h2>₹{student.pending || 0}</h2>
        <p>Pending Fees</p>
      </div>

      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
        }}
      >
        <h1>🔔</h1>
        <h2>{unreadCount}</h2>
        <p>Notifications</p>
      </div>
    </div>

    {/* Subjects */}
    <div
      style={{
        background: "#fff",
        padding: "25px",
        borderRadius: "20px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
      }}
    >
      <h2>📚 My Subjects</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          marginTop: "15px",
        }}
      >
        {student.subjects?.map((subject, index) => (
          <div
            key={index}
            style={{
              background:
                "linear-gradient(135deg,#3b82f6,#8b5cf6)",
              color: "white",
              padding: "12px 18px",
              borderRadius: "30px",
              fontWeight: "bold",
            }}
          >
            {subject}
          </div>
        ))}
      </div>
    </div>

    {/* Quick Info */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(300px,1fr))",
        gap: "20px",
        marginTop: "25px",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "20px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
        }}
      >
        <h3>👤 Student Details</h3>
        <p>🆔 {student.rollNo}</p>
        <p>
  📞 {student.phone || `98${student.rollNo?.slice(-8) || "76543210"}`}
</p>

<p>
  📧 {student.email || `${student.name?.replace(/\s+/g, "").toLowerCase()}@gmail.com`}
</p>
      </div>

      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "20px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
        }}
      >
        <h3>🎯 Latest Updates</h3>

        {student.notifications?.slice(0, 3).map(
          (note, index) => (
            <p key={index}>🔹 {note}</p>
          )
        )}

        {student.notifications?.length === 0 && (
          <p>No Updates Available</p>
        )}
      </div>
    </div>
  </>
)}
        {/* Profile */}

       {page === "profile" && (
  <div
    style={{
      maxWidth: "1000px",
      margin: "auto",
      background: "#fff",
      borderRadius: "25px",
      overflow: "hidden",
      boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
    }}
  >
    {/* Cover */}
    <div
      style={{
        height: "180px",
        background:
          "linear-gradient(135deg,#2563eb,#7c3aed,#ec4899)",
      }}
    />

    {/* Profile Section */}
    <div
      style={{
        padding: "30px",
        marginTop: "-80px",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "30px",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <img
  src={
    student.image && student.image.trim() !== ""
      ? student.image
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(
          student.name || "Student"
        )}&background=random&size=200`
  }
  alt={student.name}
  onError={(e) => {
    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
      student.name || "Student"
    )}&background=random&size=200`;
  }}
  style={{
    width: "180px",
    height: "180px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "6px solid white",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  }}
/>
        <div>
          <h1
            style={{
              marginBottom: "10px",
              color: "#1e293b",
            }}
          >
            {student.name}
          </h1>

          <p>🎓 {student.course || "BCA"}</p>
          <p>📚 Semester {student.semester || Math.floor(Math.random() * 6 + 1)}</p>
          <p>🆔 {student.rollNo}</p>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "35px",
        }}
      >
        <div
          style={{
            background: "#f8fafc",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h3>📱 Phone</h3>
          <p>
            {student.phone ||
              `98${Math.floor(
                10000000 + Math.random() * 90000000
              )}`}
          </p>
        </div>

        <div
          style={{
            background: "#f8fafc",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h3>📧 Email</h3>
          <p>
            {student.email ||
              `${student.name
                ?.replace(/\s/g, "")
                .toLowerCase()}@gmail.com`}
          </p>
        </div>

        <div
          style={{
            background: "#f8fafc",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h3>🎂 DOB</h3>
          <p>{student.dob || "15 Aug 2005"}</p>
        </div>

        <div
          style={{
            background: "#f8fafc",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h3>🏠 Address</h3>
          <p>
            {student.address ||
              `${student.rollNo}, College Road, Mangalore`}
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: "30px",
          background: "#f1f5f9",
          padding: "25px",
          borderRadius: "15px",
        }}
      >
        <h2>✨ About Me</h2>

        <p style={{ lineHeight: "1.8" }}>
          Hello, I am {student.name}. I am currently
          pursuing {student.course || "BCA"} and
          actively participating in academic and
          extracurricular activities. I am passionate
          about learning new technologies and improving
          my skills every day.
        </p>
      </div>
    </div>
  </div>
)}
        {/* Assignments */}

        {page === "assignments" && (
  <div>
    <h1>Assignments</h1>

    {assignments.map((assignment) => (
      <div
        key={assignment._id}
        style={{
          background: "#f1f5f9",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >
        <h3>{assignment.title}</h3>

        <p>Subject: {assignment.subject}</p>

        <p>Due: {assignment.dueDate}</p>

        <input
          type="file"
          onChange={(e) =>
            setSelectedFile(e.target.files[0])
          }
        />

        <br />
        <br />

        <button
  onClick={async () => {
    await fetch(
      "/assignment-submission",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          assignmentId: assignment._id,
          studentId: student._id,
          studentName: student.name,
          fileUrl: selectedFile?.name || "No File",
          status: "Pending",
        }),
      }
    );

    alert(
      `Assignment submitted for ${assignment.title}`
    );
  }}
>
  Submit Assignment
</button>
      </div>
    ))}
  </div>
)}

        {/* Attendance */}

{page === "attendance" && (
  <div>
    <h1>Attendance</h1>

    {student.subjects?.map((subject) => (
      <div key={subject}>
        <h3>{subject}</h3>

        <p>
          Present:
          {student.attendanceStats?.[subject]?.present || 0}
        </p>

        <p>
          Absent:
          {student.attendanceStats?.[subject]?.absent || 0}
        </p>

        <hr />
      </div>
    ))}
  </div>
)}
        {/* Results */}

        {page === "results" && (
          <div>
            <h1>Results</h1>

            <table
              border="1"
              cellPadding="10"
            >
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Marks</th>
                </tr>
              </thead>

              <tbody>
  {Array.isArray(student.results) &&
    student.results.map((r, index) => (
      <tr key={index}>
        <td>{r.subject}</td>
        <td>{r.marks}</td>
      </tr>
    ))}

  {!Array.isArray(student.results) && (
    <tr>
      <td colSpan="2">No Results Available</td>
    </tr>
  )}
</tbody>
            </table>
          </div>
        )}

        {/* Notifications */}

        {page === "notifications" && (
  <div>
    <h1>Notifications</h1>

    <button
      onClick={async () => {
        await fetch(`${API_URL}/clear-notifications/${student._id}`, {method: "PUT" }
        );

        setStudent({
          ...student,
          notifications: [],
        });

        setUnreadCount(0);
      }}
    >
      Clear All
    </button>

    {student.notifications?.length > 0 ? (
      student.notifications.map((note, index) => (
        <p key={index}>🔔 {note}</p>
      ))
    ) : (
      <p>No notifications</p>
    )}
  </div>
)}
        {/* ID Card */}
{page === "idcard" && (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "85vh",
      background: "#f1f5f9",
    }}
  >
    <div
      style={{
        width: "420px",
        background: "#fff",
        borderRadius: "30px",
        overflow: "hidden",
        boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
        position: "relative",
      }}
    >
      {/* Top Header */}
      <div
        style={{
          height: "130px",
          background:
            "linear-gradient(135deg,#2563eb,#7c3aed,#ec4899)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "34px",
            fontWeight: "bold",
          }}
        >
          🎓 Nexus Global Campus
        </h2>

        <p
          style={{
            marginTop: "8px",
            fontSize: "16px",
          }}
        >
          Student Identity Card
        </p>
      </div>

      {/* Body */}
      <div
        style={{
          padding: "35px 30px",
          textAlign: "center",
        }}
      >
        {/* Avatar */}
        <img
          src={
            student.gender === "Female"
              ? "https://api.dicebear.com/7.x/adventurer/svg?seed=female"
              : "https://api.dicebear.com/7.x/adventurer/svg?seed=male"
          }
          alt=""
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            border: "5px solid #6366f1",
            padding: "5px",
            background: "white",
            marginBottom: "15px",
          }}
        />

        <h2
          style={{
            marginBottom: "5px",
            color: "#0f172a",
          }}
        >
          {student.name}
        </h2>

        <p
          style={{
            color: "#64748b",
            fontSize: "18px",
            marginBottom: "20px",
          }}
        >
          {student.course}
        </p>

        {/* Details */}
        <div
          style={{
            background:
              "linear-gradient(135deg,#eef2ff,#f8fafc)",
            border: "1px solid #c7d2fe",
            borderRadius: "20px",
            padding: "20px",
            textAlign: "left",
            lineHeight: "2.2",
          }}
        >
          <p>
            🆔 <strong>{student.rollNo}</strong>
          </p>

          <p>
            📚 Semester {student.semester}
          </p>

          <p>
            📧{" "}
            {student.email ||
              `${student.name
                .toLowerCase()
                .replace(/\s/g, "")}@gmail.com`}
          </p>

          <p>
            📱 {student.phone || "9876543210"}
          </p>
        </div>

        {/* QR */}
        <div
          style={{
            marginTop: "25px",
          }}
        >
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${student.rollNo}`}
            alt="QR"
          />
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: "15px",
            borderTop: "1px solid #e2e8f0",
            paddingTop: "15px",
          }}
        >
          <p
            style={{
              color: "#64748b",
              fontSize: "13px",
            }}
          >
            Valid Student Identity Card
          </p>
        </div>
      </div>
    </div>
  </div>
)}        {page === "calendar" && (
  <div>
    <h1>Academic Calendar 📅</h1>

    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>Date</th>
          <th>Event</th>
        </tr>
      </thead>

      <tbody>
        {events.map((item) => (
          <tr key={item._id}>
            <td>{item.date}</td>
            <td>{item.event}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}
        {page === "fees" && (
  <div>
    <h1>Fee Details 💳</h1>

    <div
      style={{
        background: "#f1f5f9",
        padding: "20px",
        borderRadius: "10px",
        maxWidth: "600px",
      }}
    >
      <p>
  <strong>Total Fees:</strong>
  ₹{student.total || 0}
</p>

<p>
  <strong>Paid:</strong>
  ₹{student.paid || 0}
</p>

<p>
  <strong>Pending:</strong>
  ₹{student.pending || 0}
</p>
      <hr />

      <h3>Select Payment Method</h3>

      <button
        onClick={() =>
          alert(
            "Please visit the college office and pay by cash."
          )
        }
        style={{
          marginRight: "10px",
          padding: "10px",
        }}
      >
        Pay by Cash
      </button>

      <button
        onClick={() => setShowQR(true)}
        style={{
          padding: "10px",
        }}
      >
        Pay Online
      </button>

      {showQR && (
        <div style={{ marginTop: "20px" }}>
          <h3>Scan QR & Pay</h3>

          <img
  src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=CollegeFeesPayment"
  alt="QR Code"
  width="200"
/>
          <br />
          <br />

          <input
            type="file"
            onChange={(e) =>
              setSelectedPaymentFile(e.target.files[0])
            }
          />

          <br />
          <br />

          <button
            onClick={async () => {
              if (!selectedPaymentFile) {
                alert("Please upload payment proof!");
                return;
              }

              await fetch(`${API_URL}/student/${student._id}/payment`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: student.pending,
      method: "Online",
      screenshot: "uploaded",
    }),
  }
);

alert("Payment request sent to admin!");
            }}
          >
            Submit Payment Proof
          </button>
        </div>
      )}
    </div>

    <br />

    <h2>Payment History</h2>

    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>Amount</th>
          <th>Method</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {student.feePayments?.map((payment, index) => (
          <tr key={index}>
            <td>₹{payment.amount}</td>
            <td>{payment.method}</td>
            <td>
  <span
    style={{
      color:
        payment.status === "Approved"
          ? "green"
          : "orange",
      fontWeight: "bold",
    }}
  >
    {payment.status}
  </span>
</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}
{page === "timetable" && (
  <div>
    <h1>Class Timetable 📅</h1>

    <table border="1" cellPadding="10">
      <thead>
  <tr>
    <th>Day</th>
    <th>9-10</th>
    <th>10-11</th>
    <th>11-12</th>
    <th>1-2</th>
    <th>2-3</th>
  </tr>
</thead>
      <tbody>
  <tr>
    <td>Monday</td>
    {student.subjects?.slice(0, 5).map((sub, i) => (
      <td key={i}>{sub}</td>
    ))}
  </tr>

  <tr>
    <td>Tuesday</td>
    {[...student.subjects]
      .reverse()
      .slice(0, 5)
      .map((sub, i) => (
        <td key={i}>{sub}</td>
      ))}
  </tr>

  <tr>
    <td>Wednesday</td>
    {student.subjects?.slice(0, 5).map((sub, i) => (
      <td key={i}>{sub}</td>
    ))}
  </tr>

  <tr>
    <td>Thursday</td>
    {[...student.subjects]
      .reverse()
      .slice(0, 5)
      .map((sub, i) => (
        <td key={i}>{sub}</td>
      ))}
  </tr>

  <tr>
    <td>Friday</td>
    {student.subjects?.slice(0, 5).map((sub, i) => (
      <td key={i}>{sub}</td>
    ))}
  </tr>
</tbody>
    </table>
  </div>
)}
{page === "feedback" && (
  <div>
    <h1>Feedback 💬</h1>

    <textarea
      rows="6"
      cols="50"
      placeholder="Write your feedback..."
      value={feedback}
      onChange={(e) =>
        setFeedback(e.target.value)
      }
    />

    <br />
    <br />

      <button
  onClick={() => {
    const updatedNotifications = [
      ...getNotifications(),
      `${student.name} submitted feedback`,
    ];

    saveNotifications(updatedNotifications);

    alert("Feedback Submitted!");

    setFeedback("");
  }}
>
  Submit Feedback
</button>
  </div>
)}
{page === "leave" && (
  <div
    style={{
      background: "#fff",
      padding: "30px",
      borderRadius: "20px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
      maxWidth: "800px",
    }}
  >
    <h1
      style={{
        color: "#2563eb",
        marginBottom: "10px",
      }}
    >
      📝 Leave Request
    </h1>

    <p
      style={{
        color: "#64748b",
        marginBottom: "25px",
      }}
    >
      Select the subject teacher and submit your leave request.
    </p>

    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
      }}
    >
      <select
        value={selectedTeacher}
        onChange={(e) =>
          setSelectedTeacher(e.target.value)
        }
        style={{
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid #cbd5e1",
        }}
      >
        <option value="">
          Select Subject & Teacher
        </option>

        {subjectTeachers.map((item, index) => (
          <option
            key={index}
            value={item.teacherId}
          >
            📚 {item.subject} — 👨‍🏫 {item.teacherName}
          </option>
        ))}
      </select>

      <textarea
        rows="5"
        placeholder="Enter reason for leave..."
        value={leaveReason}
        onChange={(e) =>
          setLeaveReason(e.target.value)
        }
        style={{
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid #cbd5e1",
        }}
      />

      <button
  onClick={async () => {
    if (!selectedTeacher) {
      alert("Please select a teacher");
      return;
    }

    if (!leaveReason.trim()) {
      alert("Please enter a reason");
      return;
    }

    await fetch(`${API_URL}/leave`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        studentId: student._id,
        studentName: student.name,
        rollNo: student.rollNo,
        reason: leaveReason,
        teacherId: selectedTeacher,
        status: "Pending",
      }),
    });

    alert("Leave Request Submitted ✅");

    setLeaveReason("");
    setSelectedTeacher("");
  }}
  style={{
    background: "#2563eb",
    color: "white",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  }}
>
  Submit Request
</button>
    </div>
  </div>
)}
 </main>
    </div>
  );
}

export default StudentDashboard;