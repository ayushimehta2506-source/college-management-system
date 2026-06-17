function Notifications() {
  const notifications = [
    "Mid Semester Exam starts on 20 June",
    "Assignment submission deadline tomorrow",
    "Holiday on Friday",
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h1>🔔 Notifications</h1>

      {notifications.map((note, index) => (
        <div
          key={index}
          style={{
            background: "#fff",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          {note}
        </div>
      ))}
    </div>
  );
}

export default Notifications;