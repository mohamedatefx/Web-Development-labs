import React from 'react';
import CommentList from './CommentList';

const SinglePostView = ({ post, comments }) => {
  if (!post) {
    return <p className="muted-message">Post not found.</p>;
  }

  return (
    <article className="single-post-card">
      <span className="post-avatar large-avatar">
        {post.name?.charAt(0)?.toUpperCase() || 'M'}
      </span>
      <div className="single-post-content">
        <p className="eyebrow">POST</p>
        <h2>{post.name}</h2>
        <p className="post-body">{post.content}</p>
        <CommentList comments={comments} />
      </div>
    </article>
  );
};

export default SinglePostView;
