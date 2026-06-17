import { useParams } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
const API_URL = "https://college-management-backend-92p0.onrender.com";
function StudentProfile() {
  const { id } = useParams();

  const [student, setStudent] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/students/${id}`)
      .then((res) => res.json())
      .then((data) => setStudent(data));
  }, [id]);

  const cardRef = useRef();

  if (!student) {
    return <h1>Loading...</h1>;
  }

  // Random Details
  const phones = [
    "+91 9876543210",
    "+91 9988776655",
    "+91 9123456789",
    "+91 9012345678",
  ];

  const addresses = [
    "Udupi, Karnataka",
    "Manipal, Karnataka",
    "Mangalore, Karnataka",
    "Bangalore, Karnataka",
  ];

  const bloodGroups = ["O+", "A+", "B+", "AB+"];

  const idx = (student.name?.length || 0) % 4;

  const details = {
    phone: student.phone || phones[idx],
    email:
      student.email ||
      `${student.name.replace(/\s+/g, "").toLowerCase()}@gmail.com`,
    address: student.address || addresses[idx],
    dob: student.dob || "15-08-2004",
    blood: bloodGroups[idx],
    guardian: `Mr. ${student.name.split(" ")[0]}`,
    emergency: "+91 9999999999",
  };

  const downloadCard = () => {
    toPng(cardRef.current).then((dataUrl) => {
      const link = document.createElement("a");
      link.download = `${student.name}-IDCard.png`;
      link.href = dataUrl;
      link.click();
    });
  };

  const downloadReportCard = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("ABC COLLEGE", 70, 20);

    doc.setFontSize(14);
    doc.text("STUDENT REPORT CARD", 60, 30);

    doc.text(`Name: ${student.name}`, 20, 50);
    doc.text(`Roll No: ${student.rollNo}`, 20, 60);
    doc.text(`Course: ${student.course}`, 20, 70);

    autoTable(doc, {
      startY: 90,
      head: [["Subject", "Marks"]],
      body: [
        ["Java", student.marks?.Java || 85],
        ["React", student.marks?.React || 90],
        ["DBMS", student.marks?.DBMS || 88],
      ],
    });

    doc.save(`${student.name}-Report.pdf`);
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
        ref={cardRef}
        style={{
          background:
            "linear-gradient(135deg,#2563eb,#7c3aed,#ec4899)",
          borderRadius: "30px",
          padding: "35px",
          color: "white",
          display: "flex",
          alignItems: "center",
          gap: "30px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
        }}
      >
        <img
          src={
            student.image ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(
              student.name
            )}&background=random&size=200`
          }
          alt=""
          style={{
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            border: "5px solid white",
          }}
        />

        <div>
          <h1>{student.name}</h1>
          <h2>{student.course}</h2>
          <p>🎓 Roll No: {student.rollNo}</p>
          <p>📖 Semester: {student.semester || "5"}</p>

          <div style={{ marginTop: "15px" }}>
            <button
              onClick={downloadCard}
              style={{
                padding: "10px 20px",
                border: "none",
                borderRadius: "10px",
                marginRight: "10px",
                cursor: "pointer",
              }}
            >
              Download ID
            </button>

            <button
              onClick={downloadReportCard}
              style={{
                padding: "10px 20px",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Report Card
            </button>
          </div>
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
        {[
          ["📚", student.course, "Course"],
          ["💰", `₹${student.paid ?? 0}`, "Fees Paid"],
["⏳", `₹${student.pending ?? 0}`, "Pending"],
["🎯", `${student.attendance ?? 0}%`, "Attendance"],
        ].map((item, index) => (
          <div
            key={index}
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "25px",
              textAlign: "center",
              boxShadow: "0 5px 15px rgba(0,0,0,.08)",
            }}
          >
            <h1>{item[0]}</h1>
            <h2>{item[1]}</h2>
            <p>{item[2]}</p>
          </div>
        ))}
      </div>

      {/* STUDENT INFO */}

      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "25px",
          marginTop: "25px",
        }}
      >
        <h2>Student Information</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "15px",
          }}
        >
          <Info title="📞 Phone" value={details.phone} />
          <Info title="📧 Email" value={details.email} />
          <Info title="🏠 Address" value={details.address} />
          <Info title="🎂 DOB" value={details.dob} />
          <Info title="🩸 Blood Group" value={details.blood} />
          <Info title="👨 Guardian" value={details.guardian} />
          <Info title="🚨 Emergency" value={details.emergency} />
          <Info title="🎓 Course" value={student.course} />
        </div>
      </div>

      {/* SUBJECTS */}

      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "25px",
          marginTop: "25px",
        }}
      >
        <h2>Subjects</h2>

        {(student.subjects || [
          "Java",
          "React",
          "DBMS",
          "Python",
        ]).map((subject, index) => (
          <span
            key={index}
            style={{
              background: "#dbeafe",
              color: "#2563eb",
              padding: "10px 18px",
              borderRadius: "20px",
              margin: "5px",
              display: "inline-block",
              fontWeight: "bold",
            }}
          >
            {subject}
          </span>
        ))}
      </div>

      {/* NOTIFICATIONS */}

      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "25px",
          marginTop: "25px",
        }}
      >
        <h2>Notifications 🔔</h2>

        {student.notifications?.length ? (
          student.notifications.map((n, i) => (
            <p key={i}>✅ {n}</p>
          ))
        ) : (
          <>
            <p>✅ Assignment Submitted Successfully</p>
            <p>✅ Fees Payment Verified</p>
            <p>✅ Attendance Updated</p>
          </>
        )}
      </div>
    </div>
  );
}

function Info({ title, value }) {
  return (
    <div
      style={{
        background: "#f8fafc",
        padding: "15px",
        borderRadius: "15px",
        borderLeft: "5px solid #2563eb",
      }}
    >
      <h4>{title}</h4>
      <p>{value}</p>
    </div>
  );
}

export default StudentProfile;