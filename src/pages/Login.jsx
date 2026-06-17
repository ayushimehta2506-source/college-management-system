import "./../styles/Login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("admin");
  const [rollNo, setRollNo] = useState("");
  const [password, setPassword] = useState("");

  const [showChat, setShowChat] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Hi! I am Nexus AI Assistant. Ask me anything about the college."
    }
  ]);

  const BASE_URL =
    "https://college-management-backend-xd63.onrender.com";

  const sendMessage = () => {
    if (!input.trim()) return;

    let reply = "Please contact college administration.";

    const msg = input.toLowerCase();

    if (msg.includes("course"))
      reply = "📚 We offer BCA, MCA, BBA, MBA and B.Tech.";
    else if (msg.includes("attendance"))
      reply = "✅ Attendance is available in Student Dashboard.";
    else if (msg.includes("assignment"))
      reply = "📝 Assignments can be submitted from your dashboard.";
    else if (msg.includes("fee"))
      reply = "💳 Contact Accounts Department for fee details.";
    else if (msg.includes("hi") || msg.includes("hello"))
      reply = "👋 Hello! How can I help you today?";

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: input },
      { sender: "ai", text: reply }
    ]);

    setInput("");
  };

  const handleLogin = async () => {
    try {
      localStorage.setItem("role", role);

      // ADMIN LOGIN
      if (
        role === "admin" &&
        rollNo === "admin" &&
        password === "admin123"
      ) {
        navigate("/dashboard");
        return;
      }

      // STUDENT LOGIN
      if (role === "student") {
        const res = await fetch(`${BASE_URL}/students`);

        if (!res.ok) throw new Error("Server error");

        const students = await res.json();

        const foundStudent = students.find(
          (s) =>
            s.rollNo === rollNo &&
            s.password === password
        );

        if (foundStudent) {
          localStorage.setItem(
            "studentRollNo",
            foundStudent.rollNo
          );

          navigate("/student-dashboard");
        } else {
          alert("Invalid Roll Number or Password");
        }

        return;
      }

      // TEACHER LOGIN
      if (role === "teacher") {
        const res = await fetch(`${BASE_URL}/teachers`);

        if (!res.ok) throw new Error("Server error");

        const teachers = await res.json();

        const foundTeacher = teachers.find(
          (t) =>
            t.teacherId === rollNo &&
            t.password === password
        );

        if (foundTeacher) {
          localStorage.setItem(
            "teacherId",
            foundTeacher.teacherId
          );

          localStorage.setItem(
            "teacherName",
            foundTeacher.name
          );

          localStorage.setItem(
            "teacherSubjects",
            JSON.stringify(foundTeacher.subjects)
          );

          localStorage.setItem(
            "teacherCourse",
            foundTeacher.department
          );

          localStorage.setItem(
            "teacherSemesters",
            JSON.stringify(foundTeacher.semesters)
          );

          navigate("/teacher");
        } else {
          alert("Invalid Teacher Login");
        }

        return;
      }
    } catch (error) {
      console.error(error);
      alert("Backend not connected. Please try again.");
    }
  };

  return (
    <div className="login-container">

      <div className="icon i1">🎓</div>
      <div className="icon i2">📚</div>
      <div className="icon i3">🏆</div>
      <div className="icon i4">🚀</div>

      <div className="login-box">

        <div className="login-logo">🏛️</div>

        <h2>Nexus Global Campus</h2>

        <input
          type="text"
          placeholder={
            role === "teacher"
              ? "Teacher ID"
              : "Roll Number / Admin ID"
          }
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="admin">Admin</option>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>

        <button onClick={handleLogin}>
          Login
        </button>

        <div
          className="assistant"
          onClick={() => setShowChat(!showChat)}
        >
          🤖 Need Help?
        </div>

        {showChat && (
          <div className="chat-box">

            <div className="chat-header">
              <span>🤖 Nexus AI Assistant</span>

              <button
                className="close-chat"
                onClick={() => setShowChat(false)}
              >
                ✖
              </button>
            </div>

            <div className="chat-body">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={
                    msg.sender === "user"
                      ? "user-msg"
                      : "ai-msg"
                  }
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="chat-input">

              <input
                type="text"
                placeholder="Ask about courses..."
                value={input}
                onChange={(e) =>
                  setInput(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage();
                }}
              />

              <button onClick={sendMessage}>
                Send
              </button>

            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default Login;