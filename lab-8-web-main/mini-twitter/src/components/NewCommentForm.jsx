import React, { useState } from 'react';

const NewCommentForm = ({ onCreateComment }) => {
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await onCreateComment({ comment });
      setComment('');
    } catch {
      // The parent displays the API error. Keep the comment for retry.
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="composer-card comment-composer" onSubmit={handleSubmit}>
      <h3>Add a comment</h3>
      <textarea
        placeholder="Write a comment…"
        value={comment}
        onChange={(event) => setComment(event.target.value)}
        maxLength={1000}
        required
        rows={3}
      />
      <div className="form-actions">
        <span className="muted-message">Be respectful and kind.</span>
        <button type="submit" disabled={submitting}>
          {submitting ? 'Adding…' : 'Add comment'}
        </button>
      </div>
    </form>
  );
};

export default NewCommentForm;
