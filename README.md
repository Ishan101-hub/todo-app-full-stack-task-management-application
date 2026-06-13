# Todo App

A full-stack CRUD web application built with Node.js, Express, MongoDB, and EJS templating. Users can create, view, edit, and delete tasks — all persisted to a MongoDB database. The app follows the MVC pattern with an async/await REST-style route structure.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Database Schema](#database-schema)
- [Routes](#routes)
- [How to Run Locally](#how-to-run-locally)

---

## Overview

A clean, minimal todo application where tasks are stored in a MongoDB collection via Mongoose. The UI is rendered server-side using EJS templates. Each task has a content field and a creation timestamp — users can add new tasks, edit existing ones inline, and delete them with a single click.

---

## Features

- **Create tasks** — add a new todo item via the input form on the home page
- **Read tasks** — all tasks fetched from MongoDB and rendered on page load
- **Edit tasks** — inline edit form per task, pre-filled with current content, updates via POST
- **Delete tasks** — remove a task by ID with a single click
- **Persistent storage** — all tasks survive server restarts via MongoDB Atlas
- **Timestamps** — each task automatically stores its creation date
- **Environment-secured** — MongoDB connection string stored in `.env`, never hardcoded

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Runtime** | Node.js |
| **Web framework** | Express.js |
| **Database** | MongoDB Atlas |
| **ODM** | Mongoose |
| **Templating** | EJS (Embedded JavaScript) |
| **Styling** | CSS3 |
| **Environment config** | dotenv |
| **Font** | Google Fonts — Candal |
| **Version control** | Git, GitHub |

---

## Project Structure

```
TODOAPP/
│
├── models/
│   └── TodoTask.js        # Mongoose schema and model — content (String), date (Date)
│
├── public/
│   └── stylesheets/
│       └── style.css      # Global stylesheet — layout, colours, form and list styling
│
├── views/
│   ├── todo.ejs           # Home page — task list + add new task form
│   └── todoEdit.ejs       # Edit page — inline edit form for a specific task
│
├── index.js               # Entry point — Express app, Mongoose connection, all routes
│
├── .env                   # ⚠ MongoDB credentials — excluded from version control
├── .env.sample            # ✅ Credentials template — copy this to .env
├── package.json           # npm metadata and dependencies
└── package-lock.json      # Locked dependency tree
```

---

## How It Works

1. The server starts in `index.js`, connects to MongoDB via the `DB_CONNECT` string in `.env`
2. On connection success, Express listens on port 3000
3. The home route (`GET /`) fetches all tasks from MongoDB using `TodoTask.find({})` and passes them to `todo.ejs` for server-side rendering
4. Submitting the add form sends a `POST /` request — a new `TodoTask` document is saved and the page redirects back to `/`
5. Clicking Edit navigates to `/edit/:id` — the `GET` handler fetches all tasks and the target task's ID, renders `todoEdit.ejs` with the edit form pre-filled
6. Submitting the edit form sends `POST /edit/:id` — `findByIdAndUpdate()` updates the document and redirects to `/`
7. Clicking Remove navigates to `/remove/:id` — `findByIdAndDelete()` removes the document and redirects to `/`

---

## Database Schema

**Collection: `todotasks`** (auto-named by Mongoose from model `TodoTask`)

```js
const todoTaskSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true        // task text — cannot be empty
    },
    date: {
        type: Date,
        default: Date.now     // auto-set to creation time
    }
});
```

| Field | Type | Required | Default |
|-------|------|----------|---------|
| `content` | String | ✅ Yes | — |
| `date` | Date | No | `Date.now` |
| `_id` | ObjectId | Auto | MongoDB auto-generated |

---

## Routes

| Method | Path | Handler | Description |
|--------|------|---------|-------------|
| `GET` | `/` | `TodoTask.find({})` | Fetch all tasks, render `todo.ejs` |
| `POST` | `/` | `todoTask.save()` | Create new task, redirect to `/` |
| `GET` | `/edit/:id` | `TodoTask.find({})` | Render edit page with all tasks + target ID |
| `POST` | `/edit/:id` | `findByIdAndUpdate(id, ...)` | Update task content, redirect to `/` |
| `GET` | `/remove/:id` | `findByIdAndDelete(id)` | Delete task by ID, redirect to `/` |

All route handlers use `async/await` with `try/catch` for error handling. On error, the server responds with HTTP 500 and the error message.

---

## How to Run Locally

**Requirements:** Node.js (v14+), a MongoDB Atlas account (free tier works)

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/todo-app.git
cd todo-app

# 2. Install dependencies
npm install

# 3. Set up your environment variables
cp .env.sample .env
# Open .env and replace the placeholder with your MongoDB Atlas connection string

# 4. Start the server
node index.js

# 5. Open in your browser
open http://localhost:3000
```

**Getting your MongoDB connection string:**
1. Go to [cloud.mongodb.com](https://cloud.mongodb.com)
2. Click your cluster → **Connect** → **Connect your application**
3. Copy the connection string and paste it as the value of `DB_CONNECT` in your `.env`
