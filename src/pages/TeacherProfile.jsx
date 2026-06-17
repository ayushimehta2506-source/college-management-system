import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
const API_URL = "https://college-management-backend-92p0.onrender.com";
function TeacherProfile() {
  const { id } = useParams();
  const [teacher, setTeacher] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/teachers/${id}`)
      .then((res) => res.json())
      .then((data) => setTeacher(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!teacher) {
    return <h1>Loading...</h1>;
  }

  const qualifications = [
    "MCA",
    "M.Tech",
    "PhD",
    "M.Sc Computer Science",
  ];

  const experiences = [
    "3 Years",
    "5 Years",
    "7 Years",
    "10 Years",
  ];

  const phones = [
    "+91 9876543210",
    "+91 9988776655",
    "+91 9123456789",
    "+91 9012345678",
  ];

  const index = teacher.name?.length % 4;

  const teacherInfo = {
    email:
      teacher.email ||
      `${teacher.name
        ?.replace(/\s+/g, "")
        .toLowerCase()}@abccollege.edu`,

    phone: teacher.phone || phones[index],

    qualification:
      teacher.qualification ||
      qualifications[index],

    experience:
      teacher.experience ||
      experiences[index],
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#eef2ff",
        padding: "30px",
      }}
    >
      {/* HERO SECTION */}

      <div
        style={{
          background:
            "linear-gradient(135deg,#2563eb,#7c3aed,#ec4899)",
          borderRadius: "30px",
          padding: "40px",
          color: "white",
          display: "flex",
          alignItems: "center",
          gap: "30px",
          boxShadow:
            "0 20px 50px rgba(0,0,0,.15)",
        }}
      >
        <img
          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
            teacher.name
          )}&background=random&size=300`}
          alt=""
          style={{
            width: "180px",
            height: "180px",
            borderRadius: "50%",
            border: "6px solid white",
            boxShadow:
              "0 10px 25px rgba(0,0,0,.2)",
          }}
        />

        <div>
          <h1
            style={{
              fontSize: "40px",
              marginBottom: "10px",
            }}
          >
            {teacher.name}
          </h1>

          <h2>
            {teacher.department || "MCA"}
          </h2>

          <p>
            Teacher ID:{" "}
            {teacher.teacherId || "T101"}
          </p>
        </div>
      </div>

      {/* STATS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        <StatCard
          title="Subjects"
          value={teacher.subjects?.length || 0}
        />

        <StatCard
          title="Semesters"
          value={teacher.semesters?.length || 0}
        />

        <StatCard
          title="Experience"
          value={teacherInfo.experience}
        />

        <StatCard
          title="Department"
          value={teacher.department || "MCA"}
        />
      </div>

      {/* DETAILS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        <InfoCard
          title="📧 Email"
          value={teacherInfo.email}
        />

        <InfoCard
          title="📞 Phone"
          value={teacherInfo.phone}
        />

        <InfoCard
          title="🎓 Qualification"
          value={teacherInfo.qualification}
        />

        <InfoCard
          title="💼 Experience"
          value={teacherInfo.experience}
        />
      </div>

      {/* SUBJECTS */}

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "25px",
          marginTop: "25px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,.08)",
        }}
      >
        <h2>📚 Subjects Handled</h2>

        <div style={{ marginTop: "15px" }}>
          {teacher.subjects?.length ? (
            teacher.subjects.map(
              (subject, index) => (
                <span
                  key={index}
                  style={{
                    background:
                      "linear-gradient(135deg,#2563eb,#7c3aed)",
                    color: "white",
                    padding: "12px 22px",
                    borderRadius: "30px",
                    margin: "6px",
                    display: "inline-block",
                    fontWeight: "bold",
                    boxShadow:
                      "0 5px 15px rgba(37,99,235,.3)",
                  }}
                >
                  {subject}
                </span>
              )
            )
          ) : (
            <p>No Subjects Assigned</p>
          )}
        </div>
      </div>

      {/* SEMESTERS */}

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "25px",
          marginTop: "25px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,.08)",
        }}
      >
        <h2>🎓 Assigned Semesters</h2>

        <div style={{ marginTop: "15px" }}>
          {teacher.semesters?.length ? (
            teacher.semesters.map(
              (sem, index) => (
                <span
                  key={index}
                  style={{
                    background:
                      "linear-gradient(135deg,#ec4899,#7c3aed)",
                    color: "white",
                    padding: "12px 22px",
                    borderRadius: "30px",
                    margin: "6px",
                    display: "inline-block",
                    fontWeight: "bold",
                  }}
                >
                  Semester {sem}
                </span>
              )
            )
          ) : (
            <p>No Semesters Assigned</p>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "20px",
        textAlign: "center",
        boxShadow:
          "0 10px 25px rgba(0,0,0,.08)",
      }}
    >
      <h2>{value}</h2>
      <p>{title}</p>
    </div>
  );
}

function InfoCard({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "20px",
        boxShadow:
          "0 10px 25px rgba(0,0,0,.08)",
      }}
    >
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}

export default TeacherProfile;