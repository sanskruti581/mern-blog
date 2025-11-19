import React, { useState } from "react";
import axios from "axios";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/posts/create", {
        title,
        content,
        author: "Sanskruti"
      });

      alert("Post created!");
      setTitle("");
      setContent("");
    } catch (err) {
      console.error(err);
      alert("Error creating post");
    }
  };

  return (
    <div className="create-post">
      <h2>Create Blog Post</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Post content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button type="submit">Publish</button>
      </form>
    </div>
  );
};

export default CreatePost;
