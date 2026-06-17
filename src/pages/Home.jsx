import "./../styles/Home.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Home() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home">

      {/* Background Effects */}
      <div className="circle c1"></div>
      <div className="circle c2"></div>
      <div className="circle c3"></div>

      {/* Clouds */}
      <div className="cloud cloud1"></div>
      <div className="cloud cloud2"></div>
      <div className="cloud cloud3"></div>

      {/* Stars */}
      <div className="stars"></div>

      {/* Graduation Caps */}
      <div className="cap cap1">🎓</div>
      <div className="cap cap2">🎓</div>
      <div className="cap cap3">🎓</div>

      {/* Rocket */}
<div className="rocket">
  🚀
</div>
<div className="rocket">
  🚀
</div>
<div className="rocket">
  🚀
</div>

      {/* Live Clock */}
      <div className="live-clock">
        🕒 {time}
      </div>

      {/* AI Badge */}
      <div className="ai-badge">
        🤖 AI Powered Campus
      </div>

      {/* Rocket */}
      <div className="rocket">
        🚀
      </div>

      {/* Earth */}
      <div className="earth">
        🌍
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">
          🏛️ NEXUS GLOBAL CAMPUS
        </h2>

        <Link to="/login">
          <button className="login-btn">
            Login
          </button>
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="hero">

        <div className="left">
          <h1 className="typing">
            Welcome To Nexus Global
          </h1>

          <p>
            A futuristic AI-powered Virtual Campus
            for Attendance, Assignments, Results,
            Timetables and Student Management.
          </p>

          <Link to="/login">
            <button className="start-btn">
              🚀 Enter Virtual Campus
            </button>
          </Link>
        </div>

        <div className="right">
          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585"
            alt="Campus"
          />
        </div>

      </section>

      {/* Stats */}
      <section className="stats">

        <div className="glass-card">
          <h2 className="counter">15K+</h2>
          <p>Students</p>
        </div>

        <div className="glass-card">
          <h2>500+</h2>
          <p>Faculty</p>
        </div>

        <div className="glass-card">
          <h2>80+</h2>
          <p>Courses</p>
        </div>

        <div className="glass-card">
          <h2>#1</h2>
          <p>Virtual Campus</p>
        </div>

        <div className="glass-card achievement">
          <h2>🏆</h2>
          <p>100% Placement Assistance</p>
        </div>

        <div className="glass-card achievement">
          <h2>⭐</h2>
          <p>Top Rated Smart Campus</p>
        </div>

      </section>

    </div>
  );
}

export default Home;