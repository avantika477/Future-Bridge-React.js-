import logo from "../assets/future-bridge.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function GoogleAuth() {
  const [hovered, setHovered] = useState(null);
  const navigate = useNavigate();

  const accounts = [
    { name: "Avantika Warrier", email: "avantika@gmail.com" },
    { name: "Student User", email: "student@gmail.com" },
    { name: "Future Bridge User", email: "user@futurebridge.com" }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        {/* LOGO */}
        <img src={logo} alt="logo" style={styles.logo} />

        {/* HEADER */}
        <h2 style={styles.title}>Choose an account</h2>
        <p style={styles.subtitle}>to continue to Future Bridge</p>

        {/* ACCOUNTS */}
        <div style={styles.list}>
          {accounts.map((acc, index) => (
            <div
              key={index}
              style={{
                ...styles.account,
                ...(hovered === index ? styles.accountHover : {})
              }}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => navigate("/welcome")}
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                alt="avatar"
                style={styles.avatar}
              />

              <div style={styles.textContainer}>
                <p style={styles.name}>{acc.name}</p>
                <p style={styles.email}>{acc.email}</p>
              </div>
            </div>
          ))}
        </div>

        {/* DIVIDER */}
        <div style={styles.divider}></div>

        {/* ADD ACCOUNT */}
        <div style={styles.addAccount}>
          + Use another account
        </div>

      </div>
    </div>
  );
}

const primaryRed = "#e94b3c";

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f9"
  },

  card: {
    width: "380px",
    background: "white",
    padding: "32px 28px",
    borderRadius: "14px",
    boxShadow: "0 12px 35px rgba(0,0,0,0.08)",
    textAlign: "center"
  },

  logo: {
    width: "85px",
    marginBottom: "12px"
  },

  title: {
    fontSize: "22px",
    fontWeight: "600",
    margin: "6px 0"
  },

  subtitle: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "22px"
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  account: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "12px",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "all 0.25s ease",
    border: "1px solid transparent"
  },

  accountHover: {
    background: "#f8faff",
    border: "1px solid #dce6ff",
    transform: "scale(1.02)"
  },

  avatar: {
    width: "42px",
    height: "42px",
    borderRadius: "50%"
  },

  textContainer: {
    textAlign: "left"
  },

  name: {
    margin: 0,
    fontSize: "14px",
    fontWeight: "600",
    color: "#222"
  },

  email: {
    margin: 0,
    fontSize: "12px",
    color: "#777"
  },

  divider: {
    height: "1px",
    background: "#eee",
    margin: "18px 0"
  },

  addAccount: {
    fontSize: "14px",
    color: primaryRed,
    fontWeight: "600",
    cursor: "pointer",
    padding: "10px",
    borderRadius: "8px",
    transition: "0.2s"
  }
};

export default GoogleAuth;