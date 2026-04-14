import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "../styles/responsive.css";
import hiring1 from "../assets/hiring1.jpg";
import hiring2 from "../assets/hiring2.jpg";
import logo from "../assets/future-bridge.png";

function Home() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const [openMenu, setOpenMenu] = useState(false);
  const [openNotifications, setOpenNotifications] = useState(false); // ✅ NEW
  const [newPost, setNewPost] = useState("");
  const [postImage, setPostImage] = useState(null);
  const [commentInput, setCommentInput] = useState({});

  const [posts, setPosts] = useState([
    {
      id: 1,
      name: "Riya Sharma",
      role: "HR Manager • TechCorp",
      content:
        "We are hiring passionate frontend developers! Great opportunity for freshers 🚀",
      image: hiring1,
      likes: 0,
      comments: []
    },
    {
      id: 2,
      name: "Arjun Mehta",
      role: "Software Engineer • StartupX",
      content:
        "Excited to share that our team is growing! Looking for creative minds in UI/UX.",
      image: hiring2,
      likes: 0,
      comments: []
    }
  ]);

  // ✅ PROFESSIONAL NOTIFICATIONS DATA
  const notifications = [
    { id: 1, text: "Your profile was viewed by a recruiter from Infosys", time: "2h ago" },
    { id: 2, text: "New job posted: UI/UX Designer at TCS", time: "5h ago" },
    { id: 3, text: "Riya Sharma accepted your connection request", time: "1d ago" },
    { id: 4, text: "Your post received 10 new likes", time: "1d ago" },
    { id: 5, text: "Complete your profile to get more visibility", time: "2d ago" }
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPostImage(URL.createObjectURL(file));
    }
  };

  const handleCreatePost = () => {
    if (!newPost.trim() && !postImage) return;

    const newEntry = {
      id: Date.now(),
      name: "Avantika Warrier",
      role: "Student • UI/UX Designer",
      content: newPost,
      image: postImage,
      likes: 0,
      comments: []
    };

    setPosts([newEntry, ...posts]);
    setNewPost("");
    setPostImage(null);
  };

  const handleLike = (id) => {
    setPosts(
      posts.map((p) =>
        p.id === id ? { ...p, likes: p.likes + 1 } : p
      )
    );
  };

  const handleComment = (id) => {
    if (!commentInput[id]) return;

    setPosts(
      posts.map((p) =>
        p.id === id
          ? { ...p, comments: [...p.comments, commentInput[id]] }
          : p
      )
    );

    setCommentInput({ ...commentInput, [id]: "" });
  };

  const handleShare = () => {
    alert("Post shared successfully!");
  };

  return (
    <div style={styles.container}>

      {/* NAVBAR */}
      <div style={styles.navbar}>
        <div style={styles.navContent}>

          {/* LEFT */}
          <div style={styles.left}>
            <img src={logo} style={styles.logoImage} />
            <h2 style={styles.logoText}>Future Bridge</h2>
            <input placeholder="Search..." style={styles.search} />
          </div>

          {/* RIGHT */}
          <div style={styles.right}>

            <span
              style={{
                ...styles.navItem,
                ...(isActive("/home") ? styles.activeNav : {})
              }}
              onClick={() => navigate("/home")}
            >
              Home
            </span>

            <span style={styles.navItem} onClick={() => navigate("/network")}>
              My Network
            </span>

            <span style={styles.navItem} onClick={() => navigate("/jobs")}>
              Jobs
            </span>

            <span style={styles.navItem} onClick={() => navigate("/messages")}>
              Messages
            </span>

            {/* ✅ UPDATED NOTIFICATIONS */}
            <div style={{ position: "relative" }}>
              <span
                style={styles.navItem}
                onClick={() => setOpenNotifications(!openNotifications)}
              >
                Notifications 
              </span>

              {openNotifications && (
                <div style={styles.notificationDropdown}>
                  <h4 style={styles.notifTitle}>Notifications</h4>

                  {notifications.map((n) => (
                    <div key={n.id} style={styles.notificationItem}>
                      <p style={styles.notifText}>{n.text}</p>
                      <span style={styles.notifTime}>{n.time}</span>
                    </div>
                  ))}

                  <div style={styles.viewAll}>View all notifications</div>
                </div>
              )}
            </div>

            {/* PROFILE MENU */}
            <div style={styles.profileBox}>
              <img
                src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                style={styles.avatar}
                onClick={() => setOpenMenu(!openMenu)}
              />

              {openMenu && (
                <div style={styles.dropdown}>
                  <div style={styles.userInfo}>
                    <p style={styles.name}>Avantika Warrier</p>
                    <p style={styles.role}>Student • UI/UX Designer</p>
                  </div>

                  <button
                    style={styles.viewBtn}
                    onClick={() => navigate("/profile-view")}
                  >
                    View My Profile
                  </button>

                  <hr />

                  <p style={styles.menuItem}>Saved Posts</p>
                  <p style={styles.menuItem}>Groups</p>

                  <p
                    style={styles.menuItem}
                    onClick={() => navigate("/events")}
                  >
                    Events
                  </p>

                  <hr />

                  <p style={styles.menuItem}>Settings</p>

                  <p
                    style={{ ...styles.menuItem, color: "red", fontWeight: "600" }}
                    onClick={() => navigate("/")}
                  >
                    Sign Out
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* FEED */}
      <div style={styles.feed}>
        <div style={styles.createPost}>
          <input
            placeholder="Start a post..."
            style={styles.postInput}
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
          />

          <label style={styles.imageUpload}>
            📷
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: "none" }}
            />
          </label>

          <button style={styles.postBtn} onClick={handleCreatePost}>
            Post
          </button>
        </div>

        {posts.map((post) => (
          <div key={post.id} style={styles.postCard}>
            <div style={styles.postHeader}>
              <img
                src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                style={styles.postAvatar}
              />
              <div>
                <p style={styles.postName}>{post.name}</p>
                <p style={styles.postRole}>{post.role}</p>
              </div>
            </div>

            <p style={styles.postContent}>{post.content}</p>

            {post.image && (
              <img src={post.image} style={styles.postImage} />
            )}

            <div style={styles.actions}>
              <span onClick={() => handleLike(post.id)}>
                👍 Like ({post.likes})
              </span>
              <span>💬 Comment ({post.comments.length})</span>
              <span onClick={handleShare}>↗ Share</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const primaryRed = "#e94b3c";

const styles = {
  container: { minHeight: "100vh", background: "#f3f6f9" },

  navbar: {
    width: "100%",
    background: "#fff4f2",
    borderBottom: "1px solid #eee"
  },

  navContent: {
    maxWidth: "1100px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 20px"
  },

  left: { display: "flex", alignItems: "center", gap: "12px" },

  logoImage: { width: "70px" },

  logoText: { color: primaryRed },

  search: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    width: "200px"
  },

  right: { display: "flex", gap: "18px", alignItems: "center" },

  navItem: { cursor: "pointer", fontWeight: "500" },

  activeNav: {
    color: primaryRed,
    borderBottom: `2px solid ${primaryRed}`,
    paddingBottom: "2px",
    fontWeight: "600"
  },

  notificationDropdown: {
    position: "absolute",
    top: "45px",
    right: "0",
    width: "300px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
    padding: "10px"
  },

  notifTitle: {
    margin: "5px 10px",
    fontSize: "16px",
    fontWeight: "600"
  },

  notificationItem: {
    padding: "10px",
    borderBottom: "1px solid #eee",
    cursor: "pointer"
  },

  notifText: { margin: 0, fontSize: "14px" },

  notifTime: { fontSize: "12px", color: "#888" },

  viewAll: {
    textAlign: "center",
    padding: "8px",
    color: primaryRed,
    cursor: "pointer",
    fontWeight: "500"
  },

  profileBox: { position: "relative" },
  avatar: { width: "38px", borderRadius: "50%", cursor: "pointer" },

  dropdown: {
    position: "absolute",
    top: "50px",
    right: "0",
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    width: "220px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
  },

  userInfo: { marginBottom: "10px" },
  name: { fontWeight: "600", margin: 0 },
  role: { fontSize: "13px", color: "#666", margin: 0 },

  viewBtn: {
    width: "100%",
    padding: "8px",
    background: primaryRed,
    color: "white",
    border: "none",
    borderRadius: "6px"
  },

  menuItem: { padding: "6px 0", cursor: "pointer" },

  feed: {
    maxWidth: "600px",
    margin: "30px auto"
  },

  createPost: { display: "flex", gap: "10px", marginBottom: "10px" },

  postInput: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd"
  },

  postBtn: {
    padding: "10px",
    background: primaryRed,
    color: "white",
    borderRadius: "8px",
    border: "none"
  },

  postCard: {
    background: "white",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
  },

  postHeader: { display: "flex", gap: "10px" },
  postAvatar: { width: "45px", borderRadius: "50%" },
  postName: { margin: 0, fontWeight: "600" },
  postRole: { margin: 0, fontSize: "13px", color: "#777" },
  postContent: { margin: "10px 0" },
  postImage: { width: "100%", borderRadius: "10px" },

  actions: {
    display: "flex",
    justifyContent: "space-around",
    marginTop: "10px",
    fontWeight: "500",
    cursor: "pointer"
  }
};

export default Home;