// src/pages/StudentDetails.jsx

import { useNavigate } from "react-router-dom";

function StudentDetails() {
  const navigate = useNavigate();

  const student = JSON.parse(
    localStorage.getItem("selectedStudent")
  );

  if (!student) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>No Student Data Found</h2>
      </div>
    );
  }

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

        <ul
          style={{
            listStyle: "none",
            padding: 0,
          }}
        >
          <li
            style={{
              margin: "15px 0",
              cursor: "pointer",
            }}
            onClick={() => navigate("/teacher")}
          >
            Dashboard
          </li>

          <li style={{ margin: "15px 0" }}>
            Assignments
          </li>

          <li style={{ margin: "15px 0" }}>
            Attendance
          </li>

          <li style={{ margin: "15px 0" }}>
            Students
          </li>

          <li style={{ margin: "15px 0" }}>
            Leave Requests
          </li>
        </ul>
      </aside>

      {/* MAIN CONTENT */}
      <main
        style={{
          flex: 1,
          padding: "40px",
          background: "#f1f5f9",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: "15px",
            padding: "30px",
            boxShadow:
              "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <h1
            style={{
              color: "#2563eb",
              marginBottom: "20px",
            }}
          >
            👨‍🎓 Student Profile
          </h1>

          <hr />

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(2, 1fr)",
              gap: "20px",
              marginTop: "25px",
            }}
          >
            <div>
              <h3>Name</h3>
              <p>{student.name}</p>
            </div>

            <div>
              <h3>Roll No</h3>
              <p>{student.rollNo}</p>
            </div>

            <div>
              <h3>Course</h3>
              <p>{student.course}</p>
            </div>

            <div>
              <h3>Semester</h3>
              <p>{student.semester}</p>
            </div>
          </div>

          {/* SUBJECTS */}
          <div
            style={{
              marginTop: "30px",
              background: "#eff6ff",
              padding: "20px",
              borderRadius: "12px",
            }}
          >
            <h2>📚 Subjects</h2>

            <ul>
              {student.subjects?.map(
                (sub, index) => (
                  <li key={index}>
                    {sub}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* CARDS */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "30px",
            }}
          >
            <div
              style={{
                flex: 1,
                background: "#dcfce7",
                padding: "20px",
                borderRadius: "12px",
                textAlign: "center",
              }}
            >
              <h3>Attendance</h3>
              <h2>85%</h2>
            </div>

            <div
              style={{
                flex: 1,
                background: "#fef3c7",
                padding: "20px",
                borderRadius: "12px",
                textAlign: "center",
              }}
            >
              <h3>Fee Status</h3>
              <h2>Pending</h2>
            </div>

            <div
              style={{
                flex: 1,
                background: "#dbeafe",
                padding: "20px",
                borderRadius: "12px",
                textAlign: "center",
              }}
            >
              <h3>Assignments</h3>
              <h2>5</h2>
            </div>
          </div>

          {/* BACK BUTTON */}
          <button
            onClick={() => navigate("/teacher")}
            style={{
              marginTop: "30px",
              padding: "10px 20px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            ← Back to Dashboard
          </button>
        </div>
      </main>
    </div>
  );
}

export default StudentDetails;