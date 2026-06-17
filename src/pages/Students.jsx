import "./../styles/Students.css";
import { useEffect, useState } from "react";
const API_URL = "https://college-management-backend-92p0.onrender.com";
function Students() {
  console.log("Students page loaded");
function Students() {
  const [assignments, setAssignments] = useState([]);
  const [newCount, setNewCount] = useState(0);

  const [students, setStudents] = useState([]);
  const fetchStudents = async () => {
  try {
    const res = await fetch(`${API_URL}/students`);
    const data = await res.json();

    console.log("Students from API:", data);

    setStudents(data);
  } catch (error) {
    console.error(error);
  }
};
  const loadAssignments = () => {
    const data =
      JSON.parse(localStorage.getItem("assignments")) || [];

    setAssignments(data);

    const lastSeen =
      Number(localStorage.getItem("lastSeen")) || 0;

    const newOnes = data.filter(
      (a) => a.createdAt > lastSeen
    );

    setNewCount(newOnes.length);
  };

  useEffect(() => {
  loadAssignments();
  fetchStudents();

  const interval = setInterval(() => {
    loadAssignments();
  }, 1000);

  return () => clearInterval(interval);
}, []);

  const markAsSeen = () => {
    localStorage.setItem("lastSeen", Date.now());
    setNewCount(0);
  };

  return (
    <div className="students">
      <h1 style={{ color: "red" }}>
  THIS IS STUDENTS.JSX
</h1>

      {/* 🔔 NOTIFICATION */}
      {newCount > 0 && (
        <div
          style={{
            background: "red",
            color: "white",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          🔔 {newCount} New Assignment(s)
          <button
            onClick={markAsSeen}
            style={{ marginLeft: "10px" }}
          >
            Mark as seen
          </button>
        </div>
      )}

      {/* STUDENTS TABLE */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student._id}</td>
              <td>{student.name}</td>
              <td>{student.course}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ASSIGNMENTS */}
      <h2 style={{ marginTop: "30px" }}>
        📚 Assignments
      </h2>

      {assignments.length === 0 ? (
        <p>No assignments yet</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Subject</th>
              <th>Due Date</th>
            </tr>
          </thead>

          <tbody>
            {assignments.map((a) => (
              <tr key={a.id}>
                <td>{a.title}</td>
                <td>{a.subject}</td>
                <td>{a.dueDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
}

export default Students;