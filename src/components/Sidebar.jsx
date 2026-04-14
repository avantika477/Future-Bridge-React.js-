function Sidebar() {
  return (
    <div style={styles.sidebar}>
      <h3>👤 Sati</h3>
      <p>🎓 Student</p>
      <p>💼 Future Bridge User</p>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "25%",
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    height: "fit-content"
  }
};

export default Sidebar;