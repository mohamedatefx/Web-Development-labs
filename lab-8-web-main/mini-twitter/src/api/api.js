const API_URL = import.meta.env.VITE_API_URL || '/api';

const request = async (path, options = {}) => {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    let message = `Request failed (${response.status}).`;
    try {
      const data = await response.json();
      message = data.message || message;
    } catch {
      // Keep the HTTP status message when the server did not return JSON.
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
};

export const getAllPosts = () => request('/posts');

export const getPostDetails = async (postId) => {
  const post = await request(`/posts/${encodeURIComponent(postId)}`);
  return { post, comments: post.comments || [] };
};

export const createNewPost = (newPostData) => request('/posts', {
  method: 'POST',
  body: JSON.stringify(newPostData),
});

export const createNewComment = (postId, newCommentData) => request(
  `/posts/${encodeURIComponent(postId)}/comments`,
  {
    method: 'POST',
    body: JSON.stringify(newCommentData),
  }
);

export const updatePost = (postId, postData) => request(`/posts/${encodeURIComponent(postId)}`, {
  method: 'PUT',
  body: JSON.stringify(postData),
});

export const deletePost = (postId) => request(`/posts/${encodeURIComponent(postId)}`, {
  method: 'DELETE',
});
