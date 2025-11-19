import React, { useState } from "react";
import axios from "axios";

function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [posts, setPosts] = useState([]);

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/posts", {
        title,
        content,
      });

      setPosts([...posts, res.data]);
      setTitle("");
      setContent("");
    } catch (err) {
      console.error("Error creating post:", err);
      alert("Error creating post");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>MERN Blog</h1>

      <h2>Create Blog Post</h2>

      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <textarea
        placeholder="Enter Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>
      <br /><br />

      <button onClick={handleSubmit}>Publish</button>

      <h2>All Blog Posts</h2>
      {posts.length === 0 && <p>No posts yet.</p>}

      {posts.map((p) => (
        <div key={p._id}>
          <h3>{p.title}</h3>
          <p>{p.content}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
