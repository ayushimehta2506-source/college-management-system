  import { useState, useEffect } from "react";
  import { assignmentsData } from "../data/assignments";
  import { useNavigate } from "react-router-dom";
  import {
    getNotifications,
    saveNotifications,
  } from "../data/notifications";
  function TeacherDashboard() {
    
    const navigate = useNavigate();
    const [page, setPage] = useState("dashboard");
    
    const [students, setStudents] = useState([]);
    const [selectedStudents, setSelectedStudents] = useState([]);
    
    const [selectedStudent, setSelectedStudent] =
    useState(null);
    const teacherName =
    localStorage.getItem("teacherName");
    const teacherId =
  localStorage.getItem("teacherId");
    const teacherCourse =
    localStorage.getItem("teacherCourse");

  const teacherSemesters =
    JSON.parse(localStorage.getItem("teacherSemesters")) || [];
  console.log("Teacher Course:", teacherCourse);
  console.log("Teacher Semesters:", teacherSemesters);
  console.log("Students:", students);
  const teacherSubjects =
    JSON.parse(
      localStorage.getItem("teacherSubjects")
    ) || [];


  const [attendanceSubject, setAttendanceSubject] =
    useState("React");
    const [leaveRequests, setLeaveRequests] =
    useState([]);
    useEffect(() => {
    fetchStudents();
  }, []);
    useEffect(() => {
    fetch("http://localhost:5000/leave")
      .then((res) => res.json())
      .then((data) => setLeaveRequests(data));
  }, []);
  const fetchStudents = async () => {
    const res = await fetch(
      "http://localhost:5000/students"
    );

    const data = await res.json();

    console.log("Students:", data);

    setStudents(data);
  };
  const updateLeaveStatus = async (leaveId, status) => {
    const leave = leaveRequests.find(
      (l) => l._id === leaveId
    );

    const endpoint =
      status === "Approved"
        ? `http://localhost:5000/leave/${leaveId}/approve`
        : `http://localhost:5000/leave/${leaveId}/reject`;

    await fetch(endpoint, {
      method: "PUT",
    });

    // Send notification to student
    await fetch(
      `http://localhost:5000/send-notification/${leave.studentId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: `Your leave request has been ${status} by ${teacherName}`,
        }),
      }
    );

    setLeaveRequests((prev) =>
      prev.map((item) =>
        item._id === leaveId
          ? { ...item, status }
          : item
      )
    );

    alert(`Leave ${status}`);
  };  // assignments state
    const [assignments, setAssignments] =
    useState(assignmentsData);

    const [title, setTitle] = useState("");
    const [subject, setSubject] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [notifications, setNotifications] =
    useState(getNotifications());

  const [newNotification, setNewNotification] = useState("");
    const [search, setSearch] = useState("");
    const [submissions, setSubmissions] = useState([]);
    useEffect(() => {
    fetch("http://localhost:5000/assignment-submission")
      .then((res) => res.json())
      .then((data) => setSubmissions(data));
  }, []);

    // add assignment
    const addAssignment = () => {
    if (!title || !subject || !dueDate) return;

    const newAssignment = {
    id: Date.now(),
    title,
    subject,
    dueDate,
    teacherId,
    teacherName,
    course: teacherCourse,
    semesters: teacherSemesters,
  };

    setAssignments([...assignments, newAssignment]);
    const updatedNotifications = [
    ...getNotifications(),
    `📚 New Assignment: ${title}`,
  ];

  saveNotifications(updatedNotifications);

    setNotifications(updatedNotifications);

    setTitle("");
    setSubject("");
    setDueDate("");
  };
    


  const filteredStudents = students.filter(
    (student) =>
      student.course === teacherCourse &&
      teacherSemesters.includes(student.semester) &&
      student.subjects?.some((sub) =>
        teacherSubjects.includes(sub)
      ) &&
      (
        student.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        student.rollNo.includes(search)
      )
  );
  console.log("teacherCourse:", teacherCourse);
  console.log("teacherSemesters:", teacherSemesters);
  console.log("teacherSubjects:", teacherSubjects);
  console.log("students:", students);
  console.log("filteredStudents:", filteredStudents);
  const handleLeaveAction = async (
    leaveId,
    status
  ) => {
    await fetch(
      `http://localhost:5000/leave/${leaveId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      }
    );

    alert(`Leave ${status}`);
  };
  const updateSubmissionStatus = async (
  submissionId,
  studentId,
  status
) => {
  await fetch(
    `http://localhost:5000/assignment-submission/${submissionId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    }
  );

  // SEND NOTIFICATION TO STUDENT
  await fetch(
    `http://localhost:5000/send-notification/${studentId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `Your assignment has been ${status}`,
      }),
    }
  );

  setSubmissions((prev) =>
    prev.map((s) =>
      s._id === submissionId
        ? { ...s, status }
        : s
    )
  );
};
const teacherStudents = students.filter(
  (student) =>
    student.course === teacherCourse &&
    teacherSemesters.includes(
      String(student.semester)
    )
);
    return (
      <div style={{ display: "flex", minHeight: "100vh" }}>
        

        {/* SIDEBAR */}
        <aside
          style={{
            width: "220px",
            background: "#1e293b",
            color: "white",
            padding: "20px",
          }}
        >
          <h2>Teacher Panel</h2>

          <ul style={{ listStyle: "none", padding: 0 }}>
            <li onClick={() => setPage("dashboard")}>
  🚀 Dashboard
</li>

<li onClick={() => setPage("assignments")}>
  📝 Upload Assignment
</li>

<li onClick={() => setPage("submissions")}>
  📂 Assignment Submissions
</li>

<li onClick={() => setPage("notifications")}>
  🔔 Notifications
</li>

<li onClick={() => setPage("attendance")}>
  📊 Attendance
</li>

<li onClick={() => setPage("fees")}>
  💰 Fee Records
</li>

<li onClick={() => setPage("students")}>
  🎓 Students
</li>

<li onClick={() => setPage("feedbacks")}>
  💬 Feedbacks
</li>

<li onClick={() => setPage("leaveRequests")}>
  📩 Leave Requests
</li>

<li onClick={() => setPage("results")}>
  🏆 Results
</li>
          </ul>
        </aside>

        {/* MAIN AREA */}
        <main style={{ flex: 1, padding: "30px" }}>

          

          {/* DASHBOARD */}
          {page === "dashboard" && (
  <>
    {/* Hero Section */}
    <div
      style={{
        background:
          "linear-gradient(135deg,#4f46e5,#7c3aed,#ec4899)",
        color: "white",
        padding: "40px",
        borderRadius: "25px",
        marginBottom: "30px",
        boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
      }}
    >
      <h1 style={{ fontSize: "38px", marginBottom: "10px" }}>
        👋 Welcome, {teacherName}
      </h1>

      <p style={{ fontSize: "18px", opacity: 0.9 }}>
        Manage Students, Assignments, Results &
        Attendance from one place.
      </p>
    </div>

    {/* Statistics */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(220px,1fr))",
        gap: "20px",
        marginBottom: "30px",
      }}
    >
      <div
        style={{
          background: "#3b82f6",
          color: "white",
          padding: "25px",
          borderRadius: "20px",
        }}
      >
        <h1>{filteredStudents.length}</h1>
        <p>🎓 Students</p>
      </div>

      <div
        style={{
          background: "#10b981",
          color: "white",
          padding: "25px",
          borderRadius: "20px",
        }}
      >
        <h1>{teacherSubjects.length}</h1>
        <p>📚 Subjects</p>
      </div>

      <div
        style={{
          background: "#f59e0b",
          color: "white",
          padding: "25px",
          borderRadius: "20px",
        }}
      >
        <h1>{submissions.length}</h1>
        <p>📝 Submissions</p>
      </div>

      <div
        style={{
          background: "#ef4444",
          color: "white",
          padding: "25px",
          borderRadius: "20px",
        }}
      >
        <h1>{leaveRequests.length}</h1>
        <p>📩 Leave Requests</p>
      </div>
    </div>

    {/* Subjects */}
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "20px",
        marginBottom: "25px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
      }}
    >
      <h2>📚 My Subjects</h2>

      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          marginTop: "15px",
        }}
      >
        {teacherSubjects.map((sub, index) => (
          <span
            key={index}
            style={{
              background: "#ede9fe",
              color: "#6d28d9",
              padding: "10px 18px",
              borderRadius: "30px",
              fontWeight: "600",
            }}
          >
            {sub}
          </span>
        ))}
      </div>
    </div>

    {/* Quick Actions */}
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "20px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
      }}
    >
      <h2>⚡ Quick Actions</h2>

      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          marginTop: "15px",
        }}
      >
        <button
          onClick={() => setPage("assignments")}
          style={{
            background: "#4f46e5",
            color: "white",
            border: "none",
            padding: "12px 22px",
            borderRadius: "12px",
            cursor: "pointer",
          }}
        >
          📝 Upload Assignment
        </button>

        <button
          onClick={() => setPage("attendance")}
          style={{
            background: "#10b981",
            color: "white",
            border: "none",
            padding: "12px 22px",
            borderRadius: "12px",
            cursor: "pointer",
          }}
        >
          📊 Attendance
        </button>

        <button
          onClick={() => setPage("results")}
          style={{
            background: "#f59e0b",
            color: "white",
            border: "none",
            padding: "12px 22px",
            borderRadius: "12px",
            cursor: "pointer",
          }}
        >
          🏆 Results
        </button>

        <button
          onClick={() => setPage("students")}
          style={{
            background: "#ec4899",
            color: "white",
            border: "none",
            padding: "12px 22px",
            borderRadius: "12px",
            cursor: "pointer",
          }}
        >
          🎓 Students
        </button>
      </div>
    </div>
  </>
)}
          {page === "assignments" && (
    <div>

      <h1>Upload Assignment</h1>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <select
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      >
        <option value="">Select Subject</option>

        {teacherSubjects.map((sub) => (
          <option key={sub} value={sub}>
            {sub}
          </option>
        ))}
      </select>

      <br /><br />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <br /><br />

      <h3>Select Students</h3>

  {filteredStudents.map((student) => (
    <div key={student._id}>
      <input
        type="checkbox"
        checked={selectedStudents.includes(student.rollNo)}
        onChange={(e) => {
          if (e.target.checked) {
            setSelectedStudents([
              ...selectedStudents,
              student.rollNo,
            ]);
          } else {
            setSelectedStudents(
              selectedStudents.filter(
                (r) => r !== student.rollNo
              )
            );
          }
        }}
      />

      {student.name} ({student.rollNo})
    </div>
  ))}
  <button
    onClick={async () => {
      const assignment = {
  title,
  subject,
  dueDate,
  teacherId,
  teacherName,
  course: teacherCourse,
  semesters: teacherSemesters,
  assignedStudents: selectedStudents,
};

      await fetch("http://localhost:5000/assignments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(assignment),
      });

      alert("Assignment Uploaded ✅");
      setTitle("");
setSubject("");
setDueDate("");
setSelectedStudents([]);
    }}
  >
    Upload Assignment
  </button>
        </div>
  )}

          {/* ASSIGNMENTS PAGE */}
          {page === "submissions" && (
    <div>
      <h1>Assignment Submissions</h1>

      {submissions.map((sub) => (
        <div
          key={sub._id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{sub.studentName}</h3>

          <p>Status: {sub.status}</p>

          <a
            href={sub.fileUrl}
            target="_blank"
            rel="noreferrer"
          >
            View File
          </a>

          <br />
          <br />

          <button
            onClick={() =>
  updateSubmissionStatus(
    sub._id,
    sub.studentId,
    "Approved"
  )
}
          >
            Approve
          </button>

          <button
            style={{ marginLeft: "10px" }}
            onClick={() =>
  updateSubmissionStatus(
    sub._id,
    sub.studentId,
    "Rejected"
  )
}
          >
            Reject
          </button>
        </div>
      ))}
    </div>
  )}
          {page === "notifications" && (
    <div>
      <h1>Notifications 🔔</h1>
      <button
    style={{
      background: "red",
      color: "white",
      border: "none",
      padding: "8px 15px",
      borderRadius: "8px",
      cursor: "pointer",
      marginBottom: "15px",
    }}
    onClick={() => {
      setNotifications([]);
      saveNotifications([]);
    }}
  >
    Clear All
  </button>

      <input
        type="text"
        placeholder="Enter notification"
        value={newNotification}
        onChange={(e) =>
          setNewNotification(e.target.value)
        }
      />

      <button
    onClick={async () => {
      if (!newNotification) return;

      for (const student of filteredStudents) {
        await fetch(
          `http://localhost:5000/send-notification/${student._id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              message: newNotification,
            }),
          }
        );
      }

      alert("Notification Sent!");
      setNewNotification("");
    }}
  >
    Post
  </button>
      {notifications.map((note, index) => (
        <div key={index}>
          <p>{note}</p>
        </div>
      ))}
    </div>
  )}
  {page === "attendance" && (
    <div>
      <h1>Attendance</h1>

      <select
    value={attendanceSubject}
    onChange={(e) =>
      setAttendanceSubject(e.target.value)
    }
  >
    {teacherSubjects.map((sub) => (
      <option key={sub} value={sub}>
        {sub}
      </option>
    ))}
  </select>

      <p>Total Students: {filteredStudents.length}</p>

      {filteredStudents.map((student) => (
        <div
          key={student._id}
          style={{
            display: "flex",
            gap: "20px",
            marginBottom: "10px",
          }}
        >
          <span>{student.name}</span>

          <select
            defaultValue={student.attendance || ""}
            onChange={async (e) => {
              const status = e.target.value;

              await fetch(
                `http://localhost:5000/students/${student._id}`,
                {
                  method: "PUT",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    ...student,
                    attendance: status,
                    subject: attendanceSubject,
                  }),
                }
              );

              alert(
                `Attendance uploaded for ${student.name} in ${attendanceSubject} ✅`
              );

              fetchStudents();
            }}
          >
            <option value="">Select</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
        </div>
      ))}
    </div>
  )}
  {page === "fees" && (
    <div>
      <h1>Student Fee Records</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Total</th>
            <th>Paid</th>
            <th>Pending</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Ayushi Mehta</td>
            <td>50000</td>
            <td>35000</td>
            <td>15000</td>
          </tr>
        </tbody>
      </table>
    </div>
  )}
  {page === "students" && (
    <div>
      <h1>Students</h1>

      <input
        type="text"
        placeholder="Search by name or roll no"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <table border="1" cellPadding="10">
        <thead>
    <tr>
      <th>Roll No</th>
      <th>Name</th>
      <th>Course</th>
      <th>Semester</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    {filteredStudents.map((student) => (
      <tr key={student._id}>
        <td>{student.rollNo}</td>
        <td>{student.name}</td>
        <td>{student.course}</td>
        <td>{student.semester}</td>

        <td>
          <button
    onClick={() => {
      localStorage.setItem(
        "selectedStudent",
        JSON.stringify(student)
      );

      navigate("/student-details");
    }}
  >
    View
  </button>
        </td>
      </tr>
    ))}
  </tbody>
      </table>
    </div>
  )}
  {page === "feedbacks" && (
    <div>
      <h1>Student Feedbacks</h1>

      <div
    style={{
      background: "white",
      color: "black",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    }}
  >
            <h3>Ayushi Mehta</h3>

        <p>
          More React practical sessions would be
          helpful.
        </p>
      </div>
    </div>
  )}
  {page === "leaveRequests" && (
    <div>
      <h1>Leave Requests</h1>
      <button
    style={{
      background: "red",
      color: "white",
      border: "none",
      padding: "8px 15px",
      borderRadius: "8px",
      cursor: "pointer",
      marginBottom: "15px",
    }}
    onClick={async () => {
      await fetch(
        "http://localhost:5000/leave/clear",
        {
          method: "DELETE",
        }
      );

      setLeaveRequests([]);
    }}
  >
    Clear All Requests
  </button>

      {leaveRequests
    .filter(
      (leave) =>
        leave.teacherId === teacherId
    )
    .map((leave) => (
        <div
          key={leave._id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{leave.studentName}</h3>

          <p>Roll No: {leave.rollNo}</p>

          <p>Reason: {leave.reason}</p>

          <p>Status: {leave.status}</p>

          <button
            onClick={() =>
              updateLeaveStatus(
                leave._id,
                "Approved"
              )
            }
          >
            Approve
          </button>

          <button
            onClick={() =>
              updateLeaveStatus(
                leave._id,
                "Rejected"
              )
            }
            style={{ marginLeft: "10px" }}
          >
            Reject
          </button>
        </div>
      ))}
    </div>
  )}
  {selectedStudent && (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999,
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "15px",
          width: "500px",
          maxHeight: "80vh",
          overflowY: "auto",
        }}
      >
        <button
          onClick={() => setSelectedStudent(null)}
          style={{
            float: "right",
            background: "red",
            color: "white",
            border: "none",
            padding: "5px 10px",
            cursor: "pointer",
          }}
        >
          ✖
        </button>

        <h2>{selectedStudent.name}</h2>

        <p><b>Roll No:</b> {selectedStudent.rollNo}</p>
        <p><b>Course:</b> {selectedStudent.course}</p>
        <p><b>Semester:</b> {selectedStudent.semester}</p>

        <h3>Subjects</h3>

        <ul>
          {selectedStudent.subjects?.map(
            (sub, index) => (
              <li key={index}>{sub}</li>
            )
          )}
        </ul>
      </div>
    </div>
  )}
  {page === "results" && (
  <>
    <h1>Manage Results</h1>

    <table>
      <thead>
        <tr>
  <th>Student</th>

  {teacherSubjects.map((subject) => (
    <th key={subject}>{subject}</th>
  ))}

  <th>Save</th>
</tr>
      </thead>

      <tbody>
        {teacherStudents.map((student) => (
          <tr key={student._id}>
            <td>{student.name}</td>

           {teacherSubjects.map((subject) => (
  <td key={subject}>
    <input
      type="number"
      onChange={(e) => {
        if (!student.marks)
          student.marks = {};

        student.marks[subject] =
          e.target.value;
      }}
    />
  </td>
))}
            <td>
              <button
  onClick={async () => {
    await fetch(
      `http://localhost:5000/students/${student._id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          ...student,

          results: Object.entries(
            student.marks || {}
          ).map(([subject, marks]) => ({
            subject,
            marks: Number(marks),
          })),
        }),
      }
    );

    alert("Result Saved");
  }}
>
  Save
</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </>
)}
        </main>
      </div>
    );
  }

  export default TeacherDashboard;