import { useNavigate } from "react-router-dom";
import logo from "../assets/future-bridge.png";

function Profile1() {
  const navigate = useNavigate();

  const skills = ["UI/UX Design", "React", "Figma", "User Research", "Prototyping"];

  return (
    <div style={styles.container}>

      {/* NAVBAR */}
      <div style={styles.navbar}>
        <div style={styles.navContent}>
          <div style={styles.left}>
            <img src={logo} style={styles.logo} />
            <h2 style={styles.brand}>Future Bridge</h2>
          </div>

          <button style={styles.backBtn} onClick={() => navigate("/home")}>
            ← Back to Feed
          </button>
        </div>
      </div>

      {/* PROFILE CARD */}
      <div style={styles.profileCard}>

        {/* COVER */}
        <div style={styles.cover}></div>

        {/* HEADER */}
        <div style={styles.headerSection}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            style={styles.avatar}
          />

          <div style={styles.userInfo}>
            <h2 style={styles.name}>Avantika Warrier</h2>
            <p style={styles.role}>UI/UX Designer • Student</p>
            <p style={styles.location}>Mumbai, India</p>
          </div>
        </div>

        {/* ABOUT */}
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <h3 style={styles.sectionTitle}>About</h3>
          </div>

          <p style={styles.text}>
            Passionate UI/UX designer focused on creating intuitive and engaging user experiences.
            Skilled in design thinking, prototyping, and front-end development.
          </p>
        </div>

        {/* EXPERIENCE */}
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <h3 style={styles.sectionTitle}>Experience</h3>
          </div>

          <div style={styles.item}>
            <p style={styles.itemTitle}>UI/UX Intern</p>
            <p style={styles.itemSub}>Future Bridge • 2025 - Present</p>
            <p style={styles.itemDesc}>
              Designed user flows and improved user experience using design thinking while contributing to responsive and intuitive interface designs.
            </p>
          </div>

          <div style={styles.item}>
            <p style={styles.itemTitle}>Frontend Developer Intern</p>
            <p style={styles.itemSub}>StartupX • 2024 - 2025</p>
            <p style={styles.itemDesc}>
              Built responsive web applications using React and focused on improving UI performance with clean and reusable components.
            </p>
          </div>
        </div>

        {/* SKILLS */}
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <h3 style={styles.sectionTitle}>Skills</h3>
          </div>

          <div style={styles.skills}>
            {skills.map((skill, i) => (
              <span key={i} style={styles.skill}>{skill}</span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

const primaryRed = "#e94b3c";

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f3f6f9"
  },

  navbar: {
    background: "#fff4f2",
    borderBottom: "1px solid #eee"
  },

  navContent: {
    maxWidth: "1100px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    padding: "14px 20px",
    alignItems: "center"
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  logo: {
    width: "42px"
  },

  brand: {
    color: primaryRed,
    margin: 0,
    fontSize: "22px",
    fontWeight: "600"
  },

  backBtn: {
    padding: "9px 16px",
    border: "none",
    borderRadius: "6px",
    background: primaryRed,
    color: "white",
    cursor: "pointer",
    fontSize: "14px"
  },

  profileCard: {
    maxWidth: "820px",
    margin: "30px auto",
    background: "white",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)"
  },

  cover: {
    height: "160px",
    background: "linear-gradient(135deg, #f4c430, #e94b3c)"
  },

  headerSection: {
    display: "flex",
    gap: "20px",
    padding: "24px",
    alignItems: "center"
  },

  avatar: {
    width: "110px",
    height: "110px",
    borderRadius: "50%",
    border: "4px solid white",
    marginTop: "-65px"
  },

  userInfo: {},

  name: {
    margin: 0,
    fontSize: "26px",
    fontWeight: "600"
  },

  role: {
    margin: "6px 0",
    color: "#555",
    fontSize: "15px"
  },

  location: {
    color: "#777",
    fontSize: "14px"
  },

  section: {
    padding: "24px",
    borderTop: "1px solid #eee"
  },

  // 🔥 Highlighted section header container
  sectionHeader: {
    background: "#fff6f5",
    borderLeft: `5px solid ${primaryRed}`,
    padding: "10px 12px",
    borderRadius: "6px",
    marginBottom: "14px"
  },

  // 🔥 Section title styled professionally
  sectionTitle: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "700",
    color: primaryRed
  },

  text: {
    color: "#444",
    lineHeight: "1.7",
    fontSize: "15.5px"
  },

  item: {
    marginBottom: "20px"
  },

  itemTitle: {
    margin: 0,
    fontWeight: "600",
    fontSize: "16px"
  },

  itemSub: {
    margin: "4px 0",
    color: "#777",
    fontSize: "13.5px"
  },

  itemDesc: {
    fontSize: "15.5px",
    color: "#444",
    lineHeight: "1.7",
    marginTop: "6px"
  },

  skills: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px"
  },

  skill: {
    background: "#ffe5e0",
    color: primaryRed,
    padding: "8px 14px",
    borderRadius: "20px",
    fontSize: "14px",
    fontWeight: "500"
  }
};

export default Profile1;