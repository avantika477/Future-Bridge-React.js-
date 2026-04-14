import { useState } from "react";

function Events() {
  const [search, setSearch] = useState("");

  const events = [
    {
      id: 1,
      title: "Pre-Internship Orientation",
      org: "Infosys HR Team",
      date: "Apr 10",
      mode: "Online",
      icon: "🎓"
    },
    {
      id: 2,
      title: "Resume Building Bootcamp",
      org: "LinkedIn Experts",
      date: "Apr 12",
      mode: "Online",
      icon: "📄"
    },
    {
      id: 3,
      title: "UI/UX Portfolio Workshop",
      org: "Google Designers",
      date: "Apr 15",
      mode: "Offline",
      icon: "🎨"
    },
    {
      id: 4,
      title: "Interview Preparation",
      org: "Amazon Recruiter",
      date: "Apr 18",
      mode: "Online",
      icon: "💼"
    },
    {
      id: 5,
      title: "Startup Networking Meetup",
      org: "Entrepreneurs Hub",
      date: "Apr 22",
      mode: "Offline",
      icon: "🤝"
    }
  ];

  const filtered = events.filter(e =>
    e.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>

        <h1 style={styles.heading}>🚀 Career Growth Events</h1>

        {/* SEARCH */}
        <div style={styles.searchBox}>
          <input
            placeholder="Search workshops, seminars..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.input}
          />
          <button style={styles.searchBtn}>Search</button>
        </div>

        {/* EVENT CARDS */}
        <div style={styles.grid}>
          {filtered.map(event => (
            <div key={event.id} style={styles.card}>

              <div style={styles.icon}>{event.icon}</div>

              <h3 style={styles.title}>{event.title}</h3>

              <p style={styles.org}>{event.org}</p>

              <p style={styles.meta}>
                {event.date} • {event.mode}
              </p>

              <button style={styles.btn}>Register</button>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

const primary = "#e94b3c";

const styles = {
  container: { background: "#f3f6f9", minHeight: "100vh", padding: 20 },
  wrapper: { maxWidth: 1100, margin: "0 auto" },

  heading: { marginBottom: 20 },

  searchBox: { display: "flex", gap: 10, marginBottom: 20 },

  input: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    border: "1px solid #ddd"
  },

  searchBtn: {
    background: primary,
    color: "#fff",
    border: "none",
    padding: "12px 18px",
    borderRadius: 8
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 20
  },

  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 14,
    textAlign: "center",
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)"
  },

  icon: { fontSize: 35 },

  title: { fontSize: 16, fontWeight: 600 },

  org: { fontSize: 13, color: "#555" },

  meta: { fontSize: 12, color: "#888" },

  btn: {
    marginTop: 10,
    background: primary,
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: 6
  }
};

export default Events;