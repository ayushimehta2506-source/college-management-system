import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import {
  getNotifications,
  saveNotifications,
} from "../data/notifications";
import "./../styles/Dashboard.css";
import {
  FaTachometerAlt,
  FaUserGraduate,
  FaClipboardCheck,
  FaBook,
  FaCalendarAlt,
  FaMoneyBillWave,
} from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const [page, setPage] = useState("dashboard");
  useEffect(() => {
  fetchStudents();
}, []);

const fetchStudents = async () => {
  try {
    const res = await fetch("http://localhost:5000/students");
    const data = await res.json();

    console.log("MongoDB Students:", data);
console.log("Fetched data:", data);
    setStudents(data);
  } catch (error) {
    console.error(error);
  }
};

  // SINGLE SOURCE OF TRUTH (IMPORTANT)
   const [students, setStudents] = useState([]);

  const [studentName, setStudentName] = useState("");
  const [studentCourse, setStudentCourse] = useState("");
  const [rollNo, setRollNo] = useState("");
const [dob, setDob] = useState("");
const [phone, setPhone] = useState("");
const [email, setEmail] = useState("");
const [address, setAddress] = useState("");
const [image, setImage] = useState("");
  
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [notificationText, setNotificationText] = useState("");
  const [eventTitle, setEventTitle] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
const [amount, setAmount] = useState("");
const [teachers, setTeachers] = useState([]);
const [teacherName, setTeacherName] = useState("");
const [subject, setSubject] = useState("");
const fetchTeachers = async () => {
  const res = await fetch("http://localhost:5000/teachers");
  const data = await res.json();
  setTeachers(data);
};

useEffect(() => {
  fetchTeachers();
}, []);

  

const [calendarEvents, setCalendarEvents] = useState(
  JSON.parse(localStorage.getItem("calendarEvents")) || []
);
  const navigate = useNavigate();
const [eventText, setEventText] = useState("");
const [events, setEvents] = useState([]);
  // ADD + UPDATE

const addStudent = async () => {
  if (!studentName || !studentCourse) return;

  if (editId) {
    // UPDATE
    await fetch(`http://localhost:5000/students/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  name: studentName,
  course: studentCourse,
  rollNo,
  dob,
  phone,
  email,
  address,
  image,
}),
    });

    setEditId(null);
  } else {
    // ADD NEW STUDENT
    await fetch("http://localhost:5000/students", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  name: studentName,
  course: studentCourse,
  rollNo,
  dob,
  phone,
  email,
  address,
  image,
})
    });
  }

  fetchStudents();

  setStudentName("");
  setStudentCourse("");
  setRollNo("");
setDob("");
setPhone("");
setEmail("");
setAddress("");
setImage("");
};
  // DELETE
  // DELETE
const deleteStudent = async (id) => {
  await fetch(`http://localhost:5000/students/${id}`, {
    method: "DELETE",
  });

  fetchStudents();
};
const chartData = [
  { month: "Jan", students: 120 },
  { month: "Feb", students: 180 },
  { month: "Mar", students: 250 },
  { month: "Apr", students: 320 },
  { month: "May", students: 400 },
];
console.log("Current students state:", students);
useEffect(() => {
  fetch("http://localhost:5000/students")
    .then((res) => res.json())
    .then((data) => setStudents(data));
}, []);
  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <aside>
        <h2>Admin</h2>

        <ul>
          <ul>
  <li
    className={page === "dashboard" ? "active" : ""}
    onClick={() => setPage("dashboard")}
  >
    🚀 Dashboard
  </li>

  <li
    className={page === "students" ? "active" : ""}
    onClick={() => setPage("students")}
  >
    🎓 Students
  </li>

  <li
    className={page === "teachers" ? "active" : ""}
    onClick={() => setPage("teachers")}
  >
    👨‍🏫 Teachers
  </li>

  <li
    className={page === "attendance" ? "active" : ""}
    onClick={() => setPage("attendance")}
  >
    📋 Attendance
  </li>

  <li
    className={page === "fees" ? "active" : ""}
    onClick={() => setPage("fees")}
  >
    💰 Fees
  </li>

  <li
    className={page === "notifications" ? "active" : ""}
    onClick={() => setPage("notifications")}
  >
    🔔 Notifications
  </li>

  <li
    className={page === "calendar" ? "active" : ""}
    onClick={() => setPage("calendar")}
  >
    📅 Calendar
  </li>
</ul>
        </ul>
      </aside>

      {/* MAIN */}
      <main>

        {/* DASHBOARD */}
        {page === "dashboard" && (
  <>
  
    {/* HERO */}
    <div
      style={{
        background:
          "linear-gradient(135deg,#2563eb,#7c3aed,#ec4899)",
        padding: "35px",
        borderRadius: "25px",
        color: "white",
        marginBottom: "25px",
        boxShadow: "0 10px 30px rgba(0,0,0,.15)",
      }}
    >
      <h1 style={{ margin: 0 }}>
        🎓 College Management Dashboard
      </h1>

      <p style={{ marginTop: "10px" }}>
        Manage Students, Teachers, Fees,
        Notifications & Calendar
      </p>
      
      </div>

    {/* STATS */}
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
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow:
            "0 5px 15px rgba(0,0,0,.08)",
        }}
      >
        <h1>👨‍🎓</h1>
        <h2>{students.length}</h2>
        <p>Total Students</p>
      </div>

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow:
            "0 5px 15px rgba(0,0,0,.08)",
        }}
      >
        <h1>👩‍🏫</h1>
        <h2>{teachers.length}</h2>
        <p>Total Teachers</p>
      </div>

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow:
            "0 5px 15px rgba(0,0,0,.08)",
        }}
      >
        <h1>💰</h1>
        <h2>
          ₹
          {students.reduce(
            (sum, s) => sum + (s.paid || 0),
            0
          )}
        </h2>
        <p>Fees Collected</p>
      </div>

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow:
            "0 5px 15px rgba(0,0,0,.08)",
        }}
      >
        <h1>⏳</h1>
        <h2>
          ₹
          {students.reduce(
            (sum, s) => sum + (s.pending || 0),
            0
          )}
        </h2>
        <p>Pending Fees</p>
      </div>
    </div>

    {/* CHART */}
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "20px",
        boxShadow:
          "0 5px 15px rgba(0,0,0,.08)",
      }}
    >
      <h2>📈 Student Growth</h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="students"
            fill="#2563eb"
            radius={[10, 10, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </>
)}

        {/* STUDENTS */}
        {page === "students" && (
          <>
            <h1>Students</h1>

            <input
              className="search-box"
              placeholder="Search student..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="student-form">
              <input
                placeholder="Name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
              />

              <input
                placeholder="Course"
                value={studentCourse}
                onChange={(e) => setStudentCourse(e.target.value)}
              />
              <input
  placeholder="Roll No"
  value={rollNo}
  onChange={(e) => setRollNo(e.target.value)}
/>

<input
  placeholder="DOB"
  value={dob}
  onChange={(e) => setDob(e.target.value)}
/>

<input
  placeholder="Phone"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
/>

<input
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

<input
  placeholder="Address"
  value={address}
  onChange={(e) => setAddress(e.target.value)}
/>

<input
  placeholder="Image URL"
  value={image}
  onChange={(e) => setImage(e.target.value)}
/>
              

              <button onClick={addStudent}>
                {editId ? "Update Student" : "Add Student"}
              </button>
            </div>

            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Course</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
  {students
    .filter((s) =>
      (s.name || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
                  .map((student) => (
                    
  
                      <tr
  key={student._id}
  onClick={() =>
    navigate(`/student/${student._id}`, {
      state: student,
    })
  }
>
  <td>{student._id}</td>
                      <td>{student.name}</td>
                      <td>{student.course}</td>

                      <td>
                        <button
  className="edit-btn"
  onClick={(e) => {
  e.stopPropagation();

  setEditId(student._id);
  setStudentName(student.name || "");
  setStudentCourse(student.course || "");
  setRollNo(student.rollNo || "");
  setDob(student.dob || "");
  setPhone(student.phone || "");
  setEmail(student.email || "");
  setAddress(student.address || "");
  setImage(student.image || "");
}}
>
  Edit
</button>

<button
  className="delete-btn"
  onClick={(e) => {
    e.stopPropagation();
    deleteStudent(student._id);
  }}
>
  Delete
</button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </>
        )}

        {/* ATTENDANCE (NOW DYNAMIC) */}
        {page === "attendance" && (
          <>
            <h1>Attendance</h1>

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Attendance</th>
                </tr>
              </thead>
              {console.log("Students State:", students)}
              {console.log("Students:", students)}

              <tbody>
  {students.map((student) => (
    <tr key={student._id}>
      <td>{student.name}</td>

      <td>
        <select
          value={student.attendance || ""}
         onChange={async (e) => {
  const status = e.target.value;

  const response = await fetch(
    `http://localhost:5000/students/${student._id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...student,
        attendance: status,
      }),
    }
  );

  const data = await response.json();
  console.log(data);

  fetchStudents();
}}        >
          <option value="">Select</option>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>
      </td>
    </tr>
  ))}
</tbody>
            </table>
          </>
        )}
        {page === "fees" && (
  <div style={{ padding: "20px" }}>
    <h1
      style={{
        marginBottom: "20px",
        color: "#1e293b",
      }}
    >
      Fees Management 💰
    </h1>                   

    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        overflowX: "auto",
      }}
    >
      <input
  type="text"
  placeholder="Search by Name or Roll No"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  style={{
    padding: "10px",
    marginBottom: "20px",
    width: "300px",
  }}
/>
      <div
  style={{
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
  }}
>
 <div
  style={{
    background: "#f8fafc",
    padding: "20px",
    borderRadius: "10px",
    minWidth: "180px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  }}
>
    <h3>
      ₹
      {students.reduce(
        (sum, s) => sum + (s.total),
        0
      )}
    </h3>
    <p>Total Fees</p>
  </div>

  <div
  style={{
    background: "#f8fafc",
    padding: "20px",
    borderRadius: "10px",
    minWidth: "180px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  }}
>
    <h3>
      ₹
      {students.reduce(
        (sum, s) => sum + (s.paid),
        0
      )}
    </h3>
    <p>Collected</p>
  </div>

  <div
  style={{
    background: "#f8fafc",
    padding: "20px",
    borderRadius: "10px",
    minWidth: "180px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  }}
>
    <h3>
      ₹
      {students.reduce(
        (sum, s) => sum + (s.pending),
        0
      )}
    </h3>
    <p>Pending</p>
  </div>
</div>
<p style={{ marginBottom: "15px", fontWeight: "bold" }}>
  Total Students: {students.length} |
  Pending Students: {
    students.filter(
      (s) => (s.pending || 0) > 0
    ).length
  } |
  Paid Students: {
    students.filter(
      (s) => (s.pending || 0) === 0
    ).length
  }
</p>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr
            style={{
              background: "#2563eb",
              color: "white",
            }}
          >
            <th style={{ padding: "12px" }}>Name</th>
            <th style={{ padding: "12px" }}>Roll No</th>
            <th style={{ padding: "12px" }}>Total Fees</th>
            <th style={{ padding: "12px" }}>Paid</th>
            <th style={{ padding: "12px" }}>Pending</th>
            <th style={{ padding: "12px" }}>Request</th>
            <th style={{ padding: "12px" }}>Action</th>
          </tr>
        </thead>

        <tbody>
          {students
  .filter(
    (student) =>
      student.name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      student.rollNo
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase())
  )
  .map((student) => (
            <tr
              key={student._id}
              style={{
                textAlign: "center",
                borderBottom: "1px solid #ddd",
              }}
            >
              <td style={{ padding: "12px" }}>
                {student.name}
              </td>

              <td style={{ padding: "12px" }}>
                {student.rollNo}
              </td>

              <td style={{ padding: "12px" }}>
                ₹{student.total || 0}
              </td>

              <td
                style={{
                  padding: "12px",
                  color: "green",
                  fontWeight: "bold",
                }}
              >
                ₹{student.paid || 0}
              </td>

              <td style={{ padding: "12px" }}>
  {student.pending > 0 ? (
    <span
      style={{
        background: "#fee2e2",
        color: "red",
        padding: "5px 10px",
        borderRadius: "20px",
        fontWeight: "bold",
      }}
    >
      Pending
    </span>
  ) : (
    <span
      style={{
        background: "#dcfce7",
        color: "green",
        padding: "5px 10px",
        borderRadius: "20px",
        fontWeight: "bold",
      }}
    >
      Paid
    </span>
  )}
</td>
<td>
  {student.feePayments?.length > 0 ? (
    <span style={{ color: "orange" }}>
      New Payment
    </span>
  ) : (
    <span>No Request</span>
  )}
</td>
<td>
  <td>
  {student.feePayments?.length > 0 && (
    <button
  onClick={async () => {
  await fetch(
    `http://localhost:5000/student/${student._id}/approve-payment`,
    {
      method: "PUT",
    }
  );

  alert("Payment Approved");

  fetchStudents();
}}
  style={{
    background: "green",
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  }}
>
  Approve
</button>
  )}
</td>
</td>
            </tr>
            
          ))}
        </tbody>
      </table>
    </div>
  </div>
)}

        
{page === "notifications" && (
  <>
    <h1>Send Notification</h1>

    <input
      type="text"
      placeholder="Enter notification"
      value={notificationText}
      onChange={(e) =>
        setNotificationText(e.target.value)
      }
    />

    <button
  onClick={async () => {
    if (!notificationText) return;

    for (const student of students) {
      await fetch(
        `http://localhost:5000/send-notification/${student._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: notificationText,
          }),
        }
      );
    }

    alert("Notification Sent!");
    setNotificationText("");
  }}
>
  Send
</button>
  </>
)}
{page === "calendar" && (
  <>
    <h1>Add Calendar Event</h1>

    <input
      type="date"
      id="eventDate"
    />

    <input
      type="text"
      id="eventTitle"
      placeholder="Event Name"
    />

    <button
      onClick={async () => {
        const date =
          document.getElementById("eventDate").value;

        const event =
          document.getElementById("eventTitle").value;

        await fetch(
          "http://localhost:5000/calendar",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              date,
              event,
            }),
          }
        );

        alert("Event Added");
      }}
    >
      Add Event
    </button>
  </>
)}     
{page === "teachers" && (
  <>
    <h1>Teachers</h1>

    <input
      placeholder="Teacher Name"
      value={teacherName}
      onChange={(e) => setTeacherName(e.target.value)}
    />

    <input
      placeholder="Subjects (Java, React, DBMS)"
      value={subject}
      onChange={(e) => setSubject(e.target.value)}
    />

    <button
      onClick={async () => {
        await fetch("http://localhost:5000/teachers", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: teacherName,
            subjects: subject
              .split(",")
              .map((s) => s.trim()),
          }),
        });

        setTeacherName("");
        setSubject("");

        fetchTeachers();
      }}
    >
      Add Teacher
    </button>

    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Subjects</th>
        </tr>
      </thead>

      <tbody>
        {teachers.map((teacher) => (
          <tr
            key={teacher._id}
            onClick={() =>
              navigate(`/teacher/${teacher._id}`)
            }
            style={{ cursor: "pointer" }}
          >
            <td>{teacher.name}</td>

            <td>
              {teacher.subjects?.join(", ") ||
                teacher.subject ||
                "No Subjects"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </>
)} </main>
    </div>
  );
}


export default Dashboard;