import logo from "../assets/future-bridge.png";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        {/* LOGO */}
        <img src={logo} alt="logo" style={styles.logo} />

        {/* TITLE */}
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Sign in to continue to Future Bridge</p>

        {/* FORM */}
        <input style={styles.input} placeholder="Full Name or Email" />
        <input
          style={styles.input}
          type="password"
          placeholder="Password"
        />

        {/* FORGOT PASSWORD */}
        <p style={styles.forgot}>
          <span style={styles.forgotLink}>
            Forgot Password?
          </span>
        </p>

        {/* LOGIN BUTTON */}
        <button
          style={styles.button}
          onClick={() => navigate("/welcome")}
        >
          Sign In
        </button>

        {/* OR */}
        <div style={styles.orContainer}>
          <div style={styles.line}></div>
          <span style={styles.orText}>OR</span>
          <div style={styles.line}></div>
        </div>

        {/* GOOGLE LOGIN */}
        <button
          style={styles.googleButton}
          onClick={() => navigate("/google-auth")}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
            alt="google"
            style={styles.googleIcon}
          />
          Continue with Google
        </button>

        {/* SIGNUP REDIRECT */}
        <p style={styles.signupText}>
          Don’t have an account?{" "}
          <span
            style={styles.signupLink}
            onClick={() => navigate("/")}
          >
            Create Account
          </span>
        </p>

      </div>
    </div>
  );
}

// 🎨 COLORS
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
    width: "360px",
    background: "white",
    padding: "32px 28px",
    borderRadius: "12px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    textAlign: "center"
  },

  logo: {
    width: "100px",
    marginBottom: "6px"
  },

  title: {
    fontSize: "24px",
    fontWeight: "700",
    color: primaryRed,
    margin: "5px 0"
  },

  subtitle: {
    fontSize: "13px",
    color: "#777",
    marginBottom: "18px"
  },

  input: {
    width: "90%",
    padding: "11px",
    margin: "6px 0",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "14px"
  },

  forgot: {
    width: "90%",
    margin: "6px auto 10px",
    textAlign: "right"
  },

  forgotLink: {
    fontSize: "12px",
    color: primaryRed,
    cursor: "pointer",
    fontWeight: "600"
  },

  button: {
    width: "100%",
    padding: "11px",
    background: primaryRed,
    color: "white",
    border: "none",
    borderRadius: "6px",
    marginTop: "8px",
    cursor: "pointer",
    fontWeight: "600"
  },

  orContainer: {
    display: "flex",
    alignItems: "center",
    margin: "16px 0"
  },

  line: {
    flex: 1,
    height: "1px",
    background: "#ddd"
  },

  orText: {
    margin: "0 10px",
    color: "#999",
    fontSize: "12px"
  },

  googleButton: {
    width: "100%",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    background: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: "14px"
  },

  googleIcon: {
    width: "18px",
    marginRight: "8px"
  },

  signupText: {
    marginTop: "16px",
    fontSize: "13px",
    color: "#555"
  },

  signupLink: {
    color: accentYellow,
    textDecoration: "underline",
    cursor: "pointer",
    fontWeight: "600"
  }
};

export default Login;