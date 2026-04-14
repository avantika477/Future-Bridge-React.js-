import { useState } from "react";

export default function Messages() {
  const [selectedChat, setSelectedChat] = useState(1);
  const [newMessage, setNewMessage] = useState("");

  // 👥 MORE REALISTIC USERS
  const users = [
    {
      id: 1,
      name: "Riya Sharma",
      role: "HR Manager",
      avatar: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
      online: true
    },
    {
      id: 2,
      name: "Arjun Mehta",
      role: "Software Engineer",
      avatar: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
      online: false
    },
    {
      id: 3,
      name: "Sneha Patel",
      role: "UI/UX Designer",
      avatar: "https://cdn-icons-png.flaticon.com/512/2922/2922510.png",
      online: true
    },
    {
      id: 4,
      name: "Rahul Sharma",
      role: "Product Manager",
      avatar: "https://cdn-icons-png.flaticon.com/512/4140/4140051.png",
      online: true
    },
    {
      id: 5,
      name: "Kiran Desai",
      role: "Data Analyst",
      avatar: "https://cdn-icons-png.flaticon.com/512/1995/1995574.png",
      online: false
    },
    {
      id: 6,
      name: "Neha Singh",
      role: "Frontend Developer",
      avatar: "https://cdn-icons-png.flaticon.com/512/2922/2922561.png",
      online: true
    },
    {
      id: 7,
      name: "AI Career Assistant 🤖",
      role: "Smart Assistant",
      avatar: "https://cdn-icons-png.flaticon.com/512/4712/4712109.png",
      online: true
    }
  ];

  const [messages, setMessages] = useState({
    1: [{ from: "them", text: "Hi, we have an opening for frontend role!" }],
    2: [{ from: "them", text: "Hey, are you available for collaboration?" }],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [{ from: "them", text: "Hi 👋 I can guide you in your career." }]
  });

  // 🤖 AI RESPONSES
  const aiReplies = [
    "That’s a great opportunity!",
    "I recommend updating your portfolio.",
    "Would you like resume tips?",
    "You should apply for this role 👍",
    "Let me suggest something better for you."
  ];

  const handleSend = () => {
    if (!newMessage.trim()) return;

    const updated = { ...messages };

    updated[selectedChat] = [
      ...(updated[selectedChat] || []),
      { from: "me", text: newMessage }
    ];

    setMessages(updated);
    setNewMessage("");

    setTimeout(() => {
      const reply =
        selectedChat === 7
          ? aiReplies[Math.floor(Math.random() * aiReplies.length)]
          : "Thanks for your message!";

      setMessages((prev) => ({
        ...prev,
        [selectedChat]: [
          ...prev[selectedChat],
          { from: "them", text: reply }
        ]
      }));
    }, 1000);
  };

  const activeUser = users.find((u) => u.id === selectedChat);

  return (
    <div style={styles.container}>

      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h3 style={styles.heading}>Messages</h3>

        {/* ✅ FIXED SEARCH BAR */}
        <div style={styles.searchWrapper}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            placeholder="Search..."
            style={styles.search}
          />
        </div>

        {/* USERS */}
        {users.map((user) => (
          <div
            key={user.id}
            style={{
              ...styles.userCard,
              ...(selectedChat === user.id ? styles.activeUser : {})
            }}
            onClick={() => setSelectedChat(user.id)}
          >
            <div style={styles.avatarWrapper}>
              <img src={user.avatar} style={styles.avatar} />
              {user.online && <span style={styles.onlineDot}></span>}
            </div>

            <div>
              <p style={styles.name}>{user.name}</p>
              <p style={styles.role}>{user.role}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CHAT AREA */}
      <div style={styles.chatArea}>

        {/* HEADER */}
        <div style={styles.chatHeader}>
          <div style={styles.chatUser}>
            <img src={activeUser.avatar} style={styles.headerAvatar} />
            <div>
              <p style={styles.chatTitle}>{activeUser.name}</p>
              <p style={styles.status}>
                {activeUser.online ? "Active now" : "Offline"}
              </p>
            </div>
          </div>

          <div style={styles.headerIcons}>
            <span>📞</span>
            <span>🎥</span>
            <span>⋮</span>
          </div>
        </div>

        {/* MESSAGES */}
        <div style={styles.messagesBox}>
          {(messages[selectedChat] || []).map((msg, i) => (
            <div
              key={i}
              style={{
                ...styles.message,
                ...(msg.from === "me"
                  ? styles.myMessage
                  : styles.theirMessage)
              }}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div style={styles.inputBox}>
          <span>😊</span>

          <input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Write a message..."
            style={styles.input}
          />

          <span>📎</span>

          <button style={styles.sendBtn} onClick={handleSend}>
            ➤
          </button>
        </div>

      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    background: "#f3f6f9"
  },

  sidebar: {
    width: "300px",
    background: "#fff",
    padding: "15px",
    borderRight: "1px solid #eee"
  },

  heading: {
    marginBottom: "10px"
  },

  // ✅ FIXED SEARCH BAR
  searchWrapper: {
    display: "flex",
    alignItems: "center",
    background: "#f1f3f5",
    borderRadius: "8px",
    padding: "6px 10px",
    marginBottom: "15px"
  },

  searchIcon: {
    marginRight: "6px"
  },

  search: {
    border: "none",
    outline: "none",
    background: "transparent",
    width: "100%"
  },

  userCard: {
    display: "flex",
    gap: "10px",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer"
  },

  activeUser: {
    background: "#fff4f2"
  },

  avatarWrapper: {
    position: "relative"
  },

  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%"
  },

  onlineDot: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: "8px",
    height: "8px",
    background: "#4caf50",
    borderRadius: "50%",
    border: "2px solid white"
  },

  name: {
    margin: 0,
    fontWeight: "600",
    fontSize: "14px"
  },

  role: {
    margin: 0,
    fontSize: "12px",
    color: "#666"
  },

  chatArea: {
    flex: 1,
    display: "flex",
    flexDirection: "column"
  },

  chatHeader: {
    padding: "12px 20px",
    background: "#fff",
    borderBottom: "1px solid #eee",
    display: "flex",
    justifyContent: "space-between"
  },

  chatUser: {
    display: "flex",
    gap: "10px",
    alignItems: "center"
  },

  headerAvatar: {
    width: "35px",
    height: "35px",
    borderRadius: "50%"
  },

  chatTitle: {
    margin: 0,
    fontWeight: "600"
  },

  status: {
    margin: 0,
    fontSize: "12px",
    color: "#4caf50"
  },

  headerIcons: {
    display: "flex",
    gap: "15px",
    fontSize: "18px",
    cursor: "pointer"
  },

  messagesBox: {
    flex: 1,
    padding: "20px",
    overflowY: "auto"
  },

  message: {
    padding: "10px 14px",
    borderRadius: "15px",
    marginBottom: "10px",
    maxWidth: "60%"
  },

  myMessage: {
    background: "#e94b3c",
    color: "white",
    marginLeft: "auto"
  },

  theirMessage: {
    background: "#eee"
  },

  inputBox: {
    display: "flex",
    alignItems: "center",
    padding: "10px",
    background: "#fff",
    borderTop: "1px solid #eee"
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "20px",
    border: "1px solid #ddd",
    margin: "0 10px"
  },

  sendBtn: {
    padding: "10px 14px",
    background: "#e94b3c",
    color: "white",
    border: "none",
    borderRadius: "50%",
    cursor: "pointer"
  }
};