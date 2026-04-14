import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Profile() {
  const navigate = useNavigate();

  const [image, setImage] = useState(null);
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState([]);

  // 📸 Image Upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  // ➕ Add Skill
  const handleAddSkill = (e) => {
    if (e.key === "Enter" && skillInput.trim() !== "") {
      e.preventDefault();
      setSkills([...skills, skillInput]);
      setSkillInput("");
    }
  };

  // ❌ Remove Skill
  const removeSkill = (index) => {
    const updated = skills.filter((_, i) => i !== index);
    setSkills(updated);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        {/* HEADER */}
        <div style={styles.headerCard}>
          <h2 style={styles.title}>Complete Your Profile!</h2>
          <p style={styles.subtitle}>
            Build your professional identity to stand out
          </p>
        </div>

        {/* PROFILE PHOTO */}
        <div style={styles.photoSection}>
          <label style={styles.avatar}>
            {image ? (
              <img src={image} alt="profile" style={styles.avatarImg} />
            ) : (
              <span style={styles.avatarText}>+</span>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: "none" }}
            />
          </label>

          <p style={styles.uploadText}>Upload Profile Photo</p>
        </div>

        {/* DESCRIPTION */}
        <textarea
          placeholder="Add a brief description (max 200 characters)"
          maxLength={200}
          style={styles.textarea}
        />

        {/* 🔥 SKILLS TAG INPUT */}
        <div style={styles.skillBox}>
          <input
            style={styles.skillInput}
            placeholder="Type a skill and press Enter"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleAddSkill}
          />

          {/* TAGS */}
          <div style={styles.tagsContainer}>
            {skills.map((skill, index) => (
              <div key={index} style={styles.tag}>
                {skill}
                <span
                  style={styles.removeTag}
                  onClick={() => removeSkill(index)}
                >
                  ✕
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* OTHER FIELDS */}
        <input style={styles.input} placeholder="+ Work Experience" />
        <input style={styles.input} placeholder="+ Projects" />
        <input style={styles.input} placeholder="+ Certifications" />

        {/* BUTTON */}
        <button
          style={styles.button}
          onClick={() => navigate("/welcome")}
        >
          Save & Continue
        </button>

      </div>
    </div>
  );
}

// 🎨 COLORS
const primaryRed = "#e94b3c";
const lightRed = "#fdecea";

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
    padding: "28px",
    borderRadius: "12px",
    width: "380px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    textAlign: "center"
  },

  headerCard: {
    background: lightRed,
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "18px"
  },

  title: {
    fontSize: "20px",
    fontWeight: "700",
    color: primaryRed
  },

  subtitle: {
    fontSize: "13px",
    color: "#666"
  },

  photoSection: {
    marginBottom: "15px"
  },

  avatar: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    background: "#f0f0f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 8px auto",
    overflow: "hidden",
    border: "2px dashed #ccc",
    cursor: "pointer"
  },

  avatarImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover"
  },

  avatarText: {
    fontSize: "28px",
    color: "#999"
  },

  uploadText: {
    fontSize: "13px",
    color: "#666"
  },

  textarea: {
    width: "100%",
    height: "80px",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "6px",
    border: "1px solid #ddd"
  },

  // 🔥 SKILL TAG UI
  skillBox: {
    marginBottom: "10px",
    textAlign: "left"
  },

  skillInput: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    marginBottom: "8px"
  },

  tagsContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px"
  },

  tag: {
    background: "#ffe5e0",
    color: primaryRed,
    padding: "6px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },

  removeTag: {
    cursor: "pointer",
    fontWeight: "bold"
  },

  input: {
    width: "100%",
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
    marginTop: "12px",
    cursor: "pointer"
  }
};

export default Profile;