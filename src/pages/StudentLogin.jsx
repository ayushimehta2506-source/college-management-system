
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const API_URL = "https://college-management-backend-92p0.onrender.com";
function StudentLogin() {
  const [rollNo, setRollNo] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleLogin = async () => {
  const res = await fetch(`${API_URL}/students`);
  const students = await res.json();

  const student = students.find(
    (s) =>
      s.rollNo === rollNo &&
      s.password === password
  );

  if (student) {
    localStorage.setItem(
      "studentRollNo",
      student.rollNo
    );

    navigate("/student-dashboard");
  } else {
    alert("Invalid Roll No or Password");
  }
};

  return (
    <div>
      <h1>Student Login</h1>

      <input
        placeholder="Roll No"
        value={rollNo}
        onChange={(e) => setRollNo(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />
<button onClick={handleLogin}>
  Login
</button>
    </div>
  );
}

export default StudentLogin;