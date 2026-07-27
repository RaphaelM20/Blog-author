import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function HomePage() {
  const token = localStorage.getItem("authToken");
  const currentUserId = token ? jwtDecode(token).id : null;
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/posts/author`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  const handleDelete = async (postId) => {
    await fetch(`${import.meta.env.VITE_API_URL}/posts/${postId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
      },
    });
    setPosts(posts.filter((post) => post.id !== postId));
  };

  const handlePublish = async (postId, isPublished) => {
    const url = isPublished
      ? `${import.meta.env.VITE_API_URL}/posts/${postId}/unpublish`
      : `${import.meta.env.VITE_API_URL}/posts/${postId}/publish`;
    await fetch(url, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
      },
    });
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, isPublished: !isPublished } : post,
      ),
    );
  };

  const handleLike = async (postId, likes) => {
    const alreadyLiked = likes.some((like) => like.userId === currentUserId);
    const method = alreadyLiked ? "DELETE" : "POST";

    await fetch(`${import.meta.env.VITE_API_URL}/posts/${postId}/likes`, {
      method: method,
      headers: {
        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
      },
    });

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/posts/author`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      },
    );

    const data = await response.json();
    setPosts(data);
  };

  return (
    <div className="container">
      <Link to="/posts/new" className="create-post-btn">
        Create New Post
      </Link>
      <main>
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <div className="post-card-header">
              <h2 className="post-title">{post.title}</h2>
              <span
                className={
                  post.isPublished ? "status-published" : "status-draft"
                }
              >
                {post.isPublished ? "Published" : "Draft"}
              </span>
            </div>
            <p className="post-excerpt">{post.content.substring(0, 150)}</p>
            <div className="post-actions">
              <Link
                to={`/posts/${post.id}/edit`}
                className="action-btn action-edit"
              >
                Edit
              </Link>
              <Link
                to={`/posts/${post.id}/comments`}
                className="action-btn action-edit"
              >
                Comments
              </Link>
              <button
                onClick={() => handlePublish(post.id, post.isPublished)}
                className="action-btn action-publish"
              >
                {post.isPublished ? "Unpublish" : "Publish"}
              </button>
              <button
                onClick={() => handleDelete(post.id)}
                className="action-btn action-delete"
              >
                Delete
              </button>
              <button
                onClick={() => handleLike(post.id, post.likes)}
                className={`action-btn ${post.likes.some((like) => like.userId === currentUserId) ? "action-liked" : "action-like"}`}
              >
                👍 {post.likes.length}
              </button>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

export default HomePage;
