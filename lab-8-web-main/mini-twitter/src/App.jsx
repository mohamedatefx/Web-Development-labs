import React, { useEffect, useState } from 'react';
import PostList from './components/PostList';
import NewPostForm from './components/NewPostForm';
import SinglePostView from './components/SinglePostView';
import NewCommentForm from './components/NewCommentForm';
import {
  getAllPosts,
  getPostDetails,
  createNewPost,
  createNewComment,
} from './api/api';

const App = () => {
  const [view, setView] = useState('LIST_VIEW');
  const [posts, setPosts] = useState([]);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingPost, setLoadingPost] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setError('');
        setPosts(await getAllPosts());
      } catch (err) {
        setError(err.message || 'Could not load posts.');
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const handleSelectPost = async (postId) => {
    try {
      setError('');
      setLoadingPost(true);
      setSelectedPostId(postId);
      setView('DETAIL_VIEW');
      const { post, comments } = await getPostDetails(postId);
      setSelectedPost(post);
      setComments(comments);
    } catch (err) {
      setError(err.message || 'Could not load post details.');
    } finally {
      setLoadingPost(false);
    }
  };

  const handleBackToList = () => {
    setView('LIST_VIEW');
    setSelectedPostId(null);
    setSelectedPost(null);
    setComments([]);
    setError('');
  };

  const handleCreatePost = async (newPostData) => {
    try {
      setError('');
      const createdPost = await createNewPost(newPostData);
      setPosts((currentPosts) => [createdPost, ...currentPosts]);
    } catch (err) {
      setError(err.message || 'Could not create the post.');
      throw err;
    }
  };

  const handleCreateComment = async (newCommentData) => {
    if (!selectedPostId) return;

    try {
      setError('');
      const createdComment = await createNewComment(selectedPostId, newCommentData);
      setComments((currentComments) => [...currentComments, createdComment]);
    } catch (err) {
      setError(err.message || 'Could not create the comment.');
      throw err;
    }
  };

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="brand-mark" aria-hidden="true">M</div>
        <div>
          <h1>Mini-Twitter</h1>
          <p>Share what’s happening.</p>
        </div>
        <span className="database-status"><span /> MongoDB-backed storage</span>
      </header>

      {error && (
        <div className="error-message" role="alert">
          <strong>Something went wrong:</strong> {error}
        </div>
      )}

      {view === 'LIST_VIEW' ? (
        <>
          <NewPostForm onCreatePost={handleCreatePost} />
          <section className="posts-section">
            <div className="section-heading">
              <h2>Latest posts</h2>
              <span>{posts.length} {posts.length === 1 ? 'post' : 'posts'}</span>
            </div>
            {loading ? (
              <p className="muted-message">Loading posts…</p>
            ) : (
              <PostList posts={posts} onSelectPost={handleSelectPost} />
            )}
          </section>
        </>
      ) : (
        <section className="detail-section">
          <button className="back-button" onClick={handleBackToList} type="button">
            ← Back to posts
          </button>
          {loadingPost ? (
            <p className="muted-message">Loading post…</p>
          ) : (
            <>
              <SinglePostView post={selectedPost} comments={comments} />
              {selectedPost && <NewCommentForm onCreateComment={handleCreateComment} />}
            </>
          )}
        </section>
      )}
      <footer className="app-footer">Mini-Twitter · Posts and comments are saved in MongoDB.</footer>
    </main>
  );
};

export default App;