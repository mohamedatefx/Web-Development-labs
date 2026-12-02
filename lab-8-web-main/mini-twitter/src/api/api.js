// Lab 8: use your own Express server
const SERVER_URL = "http://localhost:3000";

// Lab 7: to use your Postman mock instead, comment the line above
// and uncomment this one (paste YOUR mock URL):
// const SERVER_URL = "https://xxxx.mock.pstmn.io";

// Get all posts
export const getAllPosts = async () => {
  try {
    const response = await fetch(`${SERVER_URL}/posts`);

    if (!response.ok) {
      throw new Error("Could not get posts");
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

// Get one post and its comments
export const getPostDetails = async (postId) => {
  try {
    const postResponse = await fetch(`${SERVER_URL}/posts/${postId}`);
    if (!postResponse.ok) {
      throw new Error("Could not get the post");
    }

    const commentsResponse = await fetch(`${SERVER_URL}/posts/${postId}/comments`);
    if (!commentsResponse.ok) {
      throw new Error("Could not get the comments");
    }

    const post = await postResponse.json();
    const comments = await commentsResponse.json();

    return { post: post, comments: comments };
  } catch (error) {
    console.error(error);
    return { post: null, comments: [] };
  }
};

// Create a new post, newPostData looks like { name: "...", content: "..." }
export const createNewPost = async (newPostData) => {
  try {
    const response = await fetch(`${SERVER_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPostData),
    });

    if (!response.ok) {
      throw new Error("Could not create the post");
    }
  } catch (error) {
    console.error(error);
  }
};

// Create a new comment, newCommentData looks like { comment: "..." }
export const createNewComment = async (postId, newCommentData) => {
  try {
    const response = await fetch(`${SERVER_URL}/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCommentData),
    });

    if (!response.ok) {
      throw new Error("Could not create the comment");
    }
  } catch (error) {
    console.error(error);
  }
};