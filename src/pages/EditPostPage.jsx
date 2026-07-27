import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useParams, Link } from "react-router-dom";

function EditPostPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  const editPost = async (e) => {
    e.preventDefault();

    const response = await fetch(`${import.meta.env.VITE_API_URL}/posts/${id}`, {
      method: "PUT",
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

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTitle(data.title);
        setContent(data.content);
      });
  }, [id]);

  return (
    <div className="container">
      <Link to="/" className="back-link">
        ← Back to Posts
      </Link>
      {localStorage.getItem("authToken") ? (
        <form onSubmit={editPost}>
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <button type="submit">Edit</button>
        </form>
      ) : (
        <p>You are not authorized to edit posts.</p>
      )}
    </div>
  );
}

export default EditPostPage;
