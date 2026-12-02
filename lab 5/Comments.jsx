import { useState } from "react";
import "./Comments.css";

function Comments() {
  // The list of comments
  const [comments, setComments] = useState([
    { id: 1, name: "Sara", text: "Great explanation of components!", likes: 5 },
    { id: 2, name: "Omar", text: "Props finally make sense to me.", likes: 2 },
    { id: 3, name: "Ali", text: "Can we do a lab on useState next week?", likes: 7 },
    { id: 4, name: "You", text: "Thanks for the lab, this was fun!", likes: 0 },
  ]);

  // What the user is typing in the input
  const [newText, setNewText] = useState("");

  // Add a new comment
  function handlePost() {
    if (newText.trim() === "") return; // ignore empty comments

    const newComment = {
      id: Date.now(),
      name: "You",
      text: newText,
      likes: 0,
    };

    setComments([newComment, ...comments]);
    setNewText(""); // clear the input
  }

  // Add 1 like to the comment that was clicked
  function handleLike(id) {
    const updated = comments.map((c) =>
      c.id === id ? { ...c, likes: c.likes + 1 } : c
    );
    setComments(updated);
  }

  return (
    <div className="comments">
      <h2>Comments ({comments.length})</h2>

      <div className="input-row">
        <input
          type="text"
          placeholder="Write a comment..."
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
        <button className="post-btn" onClick={handlePost}>
          Post
        </button>
      </div>

      {comments.map((c) => (
        <div className="comment" key={c.id}>
          <div className="avatar">{c.name[0]}</div>
          <div className="bubble">
            <strong>{c.name}</strong>
            <p>{c.text}</p>
            <button className="like-btn" onClick={() => handleLike(c.id)}>
              ♥ {c.likes}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Comments;
