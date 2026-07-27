import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function PostCommentsPage() {
  const token = localStorage.getItem("authToken");
  const currentUserId = token ? jwtDecode(token).id : null;
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const { id } = useParams();

  const handleDeleteComment = async (commentId) => {
    await fetch(
      `${import.meta.env.VITE_API_URL}/posts/${id}/comments/${commentId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      },
    );
    setComments(comments.filter((comment) => comment.id !== commentId));
  };

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/posts/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setPost(data));
    fetch(`${import.meta.env.VITE_API_URL}/posts/${id}/comments`)
      .then((res) => res.json())
      .then((data) => setComments(data));
  }, [id]);

  if (!post) return <div className="loading">Loading...</div>;

  const handleLike = async (postId, commentId, likes) => {
    const alreadyLiked = likes.some((like) => like.userId === currentUserId);
    const method = alreadyLiked ? "DELETE" : "POST";

    await fetch(
      `${import.meta.env.VITE_API_URL}/posts/${postId}/comments/${commentId}/likes`,
      {
        method: method,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      },
    );

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/posts/${postId}/comments`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      },
    );

    const data = await response.json();
    setComments(data);
  };

  return (
    <div className="container">
      <Link to="/" className="back-link">
        ← Back to Posts
      </Link>
      <h2 className="post-full-article">{post.title}</h2>
      <section className="comments-section">
        <h3 className="comments-title">Comments ({comments.length})</h3>
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment">
              <p className="comment-content">{comment.content}</p>
              <button
                onClick={() => handleDeleteComment(comment.id)}
                className="action-btn action-delete"
              >
                Delete
              </button>
              <button
                onClick={() =>
                  handleLike(comment.postId, comment.id, comment.likes)
                }
                className={`action-btn ${comment.likes.some((like) => like.userId === currentUserId) ? "action-liked" : "action-like"}`}
              >
                👍 {comment.likes.length}
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default PostCommentsPage;
