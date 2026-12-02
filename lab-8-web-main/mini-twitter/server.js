const express = require("express");
const app = express();

// lets us read JSON sent in the request body
app.use(express.json());

// allows the React page (port 5173) to call this server (port 3000)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");

  // browsers send an OPTIONS "check" first, we just say OK
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

// our "database" is just an array
const posts = [];

// counters to give every post/comment its own id
let nextPostId = 1;
let nextCommentId = 1;

// ---------- POSTS ----------

// Upload a post
app.post("/posts", (req, res) => {
  const post = {
    id: nextPostId,
    name: req.body.name,
    content: req.body.content,
    comments: [],
  };
  nextPostId = nextPostId + 1;

  posts.push(post);
  res.status(201).json(post);
});

// Read all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// Read ONE post
app.get("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  res.json(post);
});

// Edit a post
app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  post.name = req.body.name;
  post.content = req.body.content;
  res.json(post);
});

// Delete a post
app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).send("Post not found");
  }

  posts.splice(index, 1); // remove 1 item at that position
  res.status(204).end();
});

// ---------- COMMENTS ----------

// Add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  const comment = {
    id: nextCommentId,
    comment: req.body.comment,
  };
  nextCommentId = nextCommentId + 1;

  post.comments.push(comment);
  res.status(201).json(comment);
});

// Read the comments of a post
app.get("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  res.json(post.comments);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
