import { useState } from "react";

export default function Network() {
  const [connections, setConnections] = useState([]);
  const [requests, setRequests] = useState([
    { id: 1, name: "Aman Verma", role: "Software Engineer" },
    { id: 2, name: "Sneha Patel", role: "UI/UX Designer" }
  ]);

  const [suggestions] = useState([
    { id: 3, name: "Rahul Sharma", role: "Product Manager" },
    { id: 4, name: "Kiran Desai", role: "Data Analyst" },
    { id: 5, name: "Neha Singh", role: "Frontend Developer" }
  ]);

  const handleAccept = (user) => {
    setConnections([...connections, user]);
    setRequests(requests.filter((r) => r.id !== user.id));
  };

  const handleReject = (id) => {
    setRequests(requests.filter((r) => r.id !== id));
  };

  const handleConnect = (user) => {
    setConnections([...connections, user]);
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>

        <h1 style={styles.heading}>My Network</h1>

        {/* CONNECTION REQUESTS */}
        <section style={styles.section}>
          <h2 style={styles.subHeading}>Connection Requests</h2>

          {requests.length === 0 && (
            <p style={styles.emptyText}>No pending requests</p>
          )}

          {requests.map((user) => (
            <div key={user.id} style={styles.card}>
              <div style={styles.userInfo}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  style={styles.avatar}
                />
                <div>
                  <p style={styles.name}>{user.name}</p>
                  <p style={styles.role}>{user.role}</p>
                </div>
              </div>

              <div style={styles.actions}>
                <button
                  style={styles.acceptBtn}
                  onClick={() => handleAccept(user)}
                >
                  Accept
                </button>
                <button
                  style={styles.rejectBtn}
                  onClick={() => handleReject(user.id)}
                >
                  Ignore
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* SUGGESTIONS */}
        <section style={styles.section}>
          <h2 style={styles.subHeading}>People You May Know</h2>

          {suggestions.map((user) => (
            <div key={user.id} style={styles.card}>
              <div style={styles.userInfo}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  style={styles.avatar}
                />
                <div>
                  <p style={styles.name}>{user.name}</p>
                  <p style={styles.role}>{user.role}</p>
                </div>
              </div>

              <button
                style={styles.connectBtn}
                onClick={() => handleConnect(user)}
              >
                + Connect
              </button>
            </div>
          ))}
        </section>

        {/* CONNECTIONS */}
        <section style={styles.section}>
          <h2 style={styles.subHeading}>Your Connections</h2>

          {connections.length === 0 && (
            <p style={styles.emptyText}>No connections yet</p>
          )}

          {connections.map((user, index) => (
            <div key={index} style={styles.card}>
              <div style={styles.userInfo}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  style={styles.avatar}
                />
                <div>
                  <p style={styles.name}>{user.name}</p>
                  <p style={styles.role}>{user.role}</p>
                </div>
              </div>

              <span style={styles.connectedTag}>Connected</span>
            </div>
          ))}
        </section>

      </div>
    </div>
  );
}

const primaryRed = "#e94b3c";

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f3f6f9",
    padding: "30px 15px"
  },

  wrapper: {
    maxWidth: "850px",
    margin: "0 auto"
  },

  heading: {
    fontSize: "28px",
    marginBottom: "25px",
    fontWeight: "600"
  },

  section: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "25px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
  },

  subHeading: {
    fontSize: "20px",
    marginBottom: "15px",
    fontWeight: "600"
  },

  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 0",
    borderBottom: "1px solid #eee"
  },

  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },

  avatar: {
    width: "45px",
    borderRadius: "50%"
  },

  name: {
    fontSize: "16px",
    fontWeight: "600",
    margin: 0
  },

  role: {
    fontSize: "13px",
    color: "#666",
    margin: 0
  },

  actions: {
    display: "flex",
    gap: "10px"
  },

  acceptBtn: {
    padding: "6px 14px",
    background: "#0a66c2",
    color: "white",
    border: "none",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: "500"
  },

  rejectBtn: {
    padding: "6px 14px",
    background: "transparent",
    border: "1px solid #ccc",
    borderRadius: "20px",
    cursor: "pointer"
  },

  connectBtn: {
    padding: "6px 16px",
    background: primaryRed,
    color: "white",
    border: "none",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: "500"
  },

  connectedTag: {
    background: "#e6f4ea",
    color: "#2e7d32",
    padding: "5px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "500"
  },

  emptyText: {
    color: "#888",
    fontStyle: "italic",
    marginTop: "10px"
  }
};