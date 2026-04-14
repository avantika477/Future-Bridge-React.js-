import logo from "../assets/future-bridge.png";
import img1 from "../assets/image1.svg";
import img2 from "../assets/image2.svg";
import img3 from "../assets/image3.svg";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ added

function Welcome() {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate(); // ✅ added

  useEffect(() => {
    setTimeout(() => setVisible(true), 200);
  }, []);

  return (
    <div style={styles.container}>

      {/* BACKGROUND BLOBS */}
      <div style={styles.bg1}></div>
      <div style={styles.bg2}></div>

      {/* LEFT SIDE */}
      <div
        style={{
          ...styles.left,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)"
        }}
      >
        <div style={styles.header}>

          {/* LOGO */}
          <img src={logo} alt="logo" style={styles.logo} />

          {/* TITLE */}
          <h1 style={styles.title}>
            Welcome to <span style={styles.brand}>Future Bridge</span>
          </h1>

        </div>

        <p style={styles.subtitle}>
          Connect, collaborate and grow professionally with a powerful student network.
        </p>

        {/* ✅ BUTTON CONNECTED */}
        <button 
          style={styles.button}
          onClick={() => navigate("/home")}
        >
          Get Started
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div
        style={{
          ...styles.right,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)"
        }}
      >
        <img src={img1} alt="main" style={styles.mainImage} />
        <img src={img2} alt="top" style={styles.topImage} />
        <img src={img3} alt="bottom" style={styles.bottomImage} />
      </div>

    </div>
  );
}

const primaryRed = "#e94b3c";

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: "80px 90px 40px",
    position: "relative",
    overflow: "hidden",
    background: "#fff"
  },

  bg1: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "rgba(233,75,60,0.15)",
    borderRadius: "50%",
    filter: "blur(100px)",
    top: "-100px",
    left: "-100px",
    zIndex: 0
  },

  bg2: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "rgba(244,196,48,0.25)",
    borderRadius: "50%",
    filter: "blur(100px)",
    bottom: "-100px",
    right: "-100px",
    zIndex: 0
  },

  left: {
    width: "50%",
    zIndex: 5,
    transition: "all 0.8s ease"
  },

  header: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "10px",
    marginBottom: "12px"
  },

  logo: {
    width: "130px"
  },

  title: {
    fontSize: "50px",
    fontWeight: "700",
    margin: "0"
  },

  brand: {
    color: primaryRed
  },

  subtitle: {
    fontSize: "20px",
    color: "#555",
    margin: "15px 0 25px",
    lineHeight: "1.5"
  },

  button: {
    padding: "14px 30px",
    background: primaryRed,
    color: "white",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px"
  },

  right: {
    width: "45%",
    position: "relative",
    height: "420px",
    zIndex: 2
  },

  mainImage: {
    width: "320px",
    position: "absolute",
    top: "45%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    animation: "floatMain 6s infinite ease-in-out"
  },

  topImage: {
    width: "130px",
    position: "absolute",
    top: "10px",
    right: "10px",
    animation: "floatSmall 5s infinite ease-in-out"
  },

  bottomImage: {
    width: "130px",
    position: "absolute",
    bottom: "20px",
    left: "10px",
    animation: "floatSmall 7s infinite ease-in-out"
  }
};

export default Welcome;