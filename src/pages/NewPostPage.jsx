import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function NewPostPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleNewPost = async (e) => {
    e.preventDefault();

    const newPostUrl = `${import.meta.env.VITE_API_URL}/posts`;

    const response = await fetch(newPostUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
      },
      body: JSON.stringify({ title: title, content: content }),
    });

    if (response.ok) {
      navigate("/");
    }
  };

  return (
    <div className="container">
      <Link to="/" className="back-link">
        ← Back to Posts
      </Link>
      {localStorage.getItem("authToken") ? (
        <form onSubmit={handleNewPost} className="post-form">
          <h2 className="post-form-title">Create New Post</h2>
          <div className="post-form-field">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="post-form-field">
            <label htmlFor="post-form-field">Content</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="auth-btn">Create</button>
        </form>
      ) : (
        <p>You are not authorized to create posts.</p>
      )}
    </div>
  );
}

export default NewPostPage;
