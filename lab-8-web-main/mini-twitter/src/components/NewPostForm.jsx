import React, { useState } from 'react';

const NewPostForm = ({ onCreatePost }) => {
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await onCreatePost({ name, content });
      setName('');
      setContent('');
    } catch {
      // The parent displays the API error. Keep the form values for retry.
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="composer-card" onSubmit={handleSubmit}>
      <h2>Create a post</h2>
      <label htmlFor="post-title">Title</label>
      <input
        id="post-title"
        type="text"
        placeholder="Give your post a title"
        value={name}
        onChange={(event) => setName(event.target.value)}
        maxLength={120}
        required
      />
      <label htmlFor="post-content">What’s on your mind?</label>
      <textarea
        id="post-content"
        placeholder="Write something…"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        maxLength={5000}
        required
        rows={4}
      />
      <div className="form-actions">
        <span className="muted-message">Your post is saved to the database.</span>
        <button type="submit" disabled={submitting}>
          {submitting ? 'Posting…' : 'Publish post'}
        </button>
      </div>
    </form>
  );
};

export default NewPostForm;
