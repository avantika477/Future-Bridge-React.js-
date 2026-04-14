function Navbar() {
  return (
    <div style={styles.nav}>
      <h2 style={{ color: "#0073b1" }}>Future Bridge</h2>
    </div>
  );
}

const styles = {
  nav: {
    padding: "15px",
    background: "white",
    borderBottom: "1px solid #ddd",
    textAlign: "center"
  }
};

export default Navbar;