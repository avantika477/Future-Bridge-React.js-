import { useState } from "react";

function Feed() {
  const [postText, setPostText] = useState("");
  const [posts, setPosts] = useState([]);

  const handlePost = () => {
    if (postText.trim() === "") return;

    const newPost = {
      id: Date.now(),
      content: postText
    };

    setPosts([newPost, ...posts]);
    setPostText("");
  };

  return (
    <div style={styles.feed}>
      
      {/* Post Box */}
      <div style={styles.postBox}>
        <textarea
          placeholder="Start a post..."
          style={styles.input}
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
        />
        <button style={styles.button} onClick={handlePost}>
          Post
        </button>
      </div>

      {/* Dynamic Posts */}
      {posts.map((post) => (
        <div key={post.id} style={styles.post}>
          <h4>👤 Sati</h4>
          <p>{post.content}</p>
        </div>
      ))}

    </div>
  );
}

const styles = {
  feed: {
    width: "50%",
    marginLeft: "20px"
  },
  postBox: {
    background: "white",
    padding: "15px",
    borderRadius: "10px"
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },
  button: {
    marginTop: "10px",
    padding: "8px 15px",
    background: "#0073b1",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  post: {
    marginTop: "20px",
    background: "white",
    padding: "15px",
    borderRadius: "10px"
  }
};

export default Feed;