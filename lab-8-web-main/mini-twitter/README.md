# Mini-Twitter — React, Express & MongoDB

A social-posting app where posts and comments are persisted in MongoDB.

## Requirements

- Node.js 18.11 or newer
- npm
- A MongoDB Atlas cluster or local MongoDB server

## Install dependencies

In this folder, run:

```bash
npm install
```

## Configure MongoDB

Create a `.env` file in this folder using `.env.example`:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/mini_twitter?retryWrites=true&w=majority
PORT=3000
CLIENT_ORIGIN=http://localhost:5173
```

Do not commit the `.env` file. In MongoDB Atlas, make sure the database user has read/write access and Network Access allows your current IP address.

## Run the app

```bash
npm run dev
```

This starts the API at http://localhost:3000 and the React app at http://localhost:5173. Vite proxies `/api` requests to Express.

Check the database connection at http://localhost:3000/api/health.

## Production

```bash
npm run build
npm start
```

Express serves the production frontend from `dist/`.

## API routes

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | API and database status |
| GET | `/api/posts` | Get all posts |
| POST | `/api/posts` | Create a post (`{ "name": "...", "content": "..." }`) |
| GET | `/api/posts/:id` | Get one post with its comments |
| PUT | `/api/posts/:id` | Update a post |
| DELETE | `/api/posts/:id` | Delete a post |
| GET | `/api/posts/:id/comments` | Get a post's comments |
| POST | `/api/posts/:id/comments` | Add a comment (`{ "comment": "..." }`) |

Posts and their comments are stored in MongoDB documents with Mongoose timestamps.
