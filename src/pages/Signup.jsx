import logo from "../assets/future-bridge.png";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <img src={logo} alt="Future Bridge Logo" style={styles.logoImage} />

        <h2 style={styles.logoText}>Future Bridge</h2>
        <p style={styles.tagline}>Grow Professionally</p>

        <input style={styles.input} placeholder="Full Name" />
        <input style={styles.input} placeholder="Phone Number" />
        <input style={styles.input} placeholder="Email ID" />
        <input style={styles.input} type="password" placeholder="Password" />
        <input style={styles.input} type="password" placeholder="Confirm Password" />

        <button style={styles.button} onClick={() => navigate("/profile")}>
          Create Account
        </button>

        <div style={styles.orContainer}>
          <div style={styles.line}></div>
          <span style={styles.orText}>OR</span>
          <div style={styles.line}></div>
        </div>

        <button style={styles.googleButton} onClick={() => navigate("/google-auth")}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
            alt="google"
            style={styles.googleIcon}
          />
          Continue with Google
        </button>

        <p style={styles.loginText}>
          Already have an account?{" "}
          <span style={styles.loginLink} onClick={() => navigate("/login")}>
            Sign In
          </span>
        </p>

      </div>
    </div>
  );
}

const primaryRed = "#e94b3c";
const accentYellow = "#f4c430";

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f8f9fb"
  },
  card: {
    background: "white",
    padding: "32px 28px",
    borderRadius: "12px",
    width: "360px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    textAlign: "center"
  },
  logoImage: { width: "110px" },
  logoText: { fontSize: "25px", color: primaryRed, margin: "2px 0", fontWeight: "700" },
  tagline: { fontStyle: "italic", color: "#777", margin: "4px 0 16px 0", fontSize: "13px" },
  input: {
    width: "90%",
    padding: "11px",
    margin: "6px 0",
    borderRadius: "6px",
    border: "1px solid #ddd"
  },
  button: {
    width: "100%",
    padding: "11px",
    background: primaryRed,
    color: "white",
    border: "none",
    borderRadius: "6px",
    marginTop: "12px"
  },
  orContainer: { display: "flex", alignItems: "center", margin: "16px 0" },
  line: { flex: 1, height: "1px", background: "#ddd" },
  orText: { margin: "0 10px", color: "#999", fontSize: "12px" },
  googleButton: {
    width: "100%",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    background: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  googleIcon: { width: "18px", marginRight: "8px" },
  loginText: { marginTop: "16px", fontSize: "13px" },
  loginLink: { color: accentYellow, textDecoration: "underline", cursor: "pointer" }
};

export default Signup;