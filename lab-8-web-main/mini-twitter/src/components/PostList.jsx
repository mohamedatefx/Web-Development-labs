import React from 'react';

const PostList = ({ posts, onSelectPost }) => {
  if (!posts.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon">✎</div>
        <h3>No posts yet</h3>
        <p>Create the first post and start the conversation.</p>
      </div>
    );
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <button
          className="post-card"
          key={post.id}
          onClick={() => onSelectPost(post.id)}
          type="button"
        >
          <span className="post-avatar">{post.name?.charAt(0)?.toUpperCase() || 'M'}</span>
          <span className="post-card-content">
            <strong>{post.name}</strong>
            <span>{post.content}</span>
            <small>{post.comments?.length || 0} comments · Open post →</small>
          </span>
        </button>
      ))}
    </div>
  );
};

export default PostList;
