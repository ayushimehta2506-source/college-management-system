import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import StudentProfile from "./pages/StudentProfile";
import TeacherDashboard from "./pages/TeacherDashboard";
import Notifications from "./pages/Notifications";
import StudentDashboard from "./pages/StudentDashboard";
import StudentLogin from "./pages/StudentLogin";
import StudentDetails from "./pages/StudentDetails";
import TeacherProfile from "./pages/TeacherProfile";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : "light"}>
      
      <button
        className="theme-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <BrowserRouter>
        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/students"
            element={<Students />}
          />

          <Route
            path="/student/:id"
            element={<StudentProfile />}
          />

          <Route
            path="/teacher"
            element={<TeacherDashboard />}
          />

          <Route
            path="/notifications"
            element={<Notifications />}
          />

          <Route
            path="/student-dashboard"
            element={<StudentDashboard />}
          />

          <Route
  path="/student-login"
  element={<StudentLogin />}
/>
<Route
  path="/student-details"
  element={<StudentDetails />}
/>
<Route
  path="/teacher/:id"
  element={<TeacherProfile />}
/>

        </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;