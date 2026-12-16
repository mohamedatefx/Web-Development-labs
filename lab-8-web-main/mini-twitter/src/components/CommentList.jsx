import React from 'react';

const CommentList = ({ comments }) => {
  return (
    <section className="comments-section">
      <h3>Comments <span>{comments?.length || 0}</span></h3>
      {comments && comments.length > 0 ? (
        <div className="comment-list">
          {comments.map((item) => (
            <article className="comment-item" key={item.id || item._id}>
              <span className="comment-avatar">C</span>
              <p>{item.comment}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="muted-message">No comments yet. Start the conversation.</p>
      )}
    </section>
  );
};

export default CommentList;
