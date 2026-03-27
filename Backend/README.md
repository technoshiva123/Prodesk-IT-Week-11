# BlogSphere API - Mission 10 (Level 3)

A professional Backend API built with Node.js, Express, and MongoDB Atlas. This project demonstrates full-stack capabilities including database relationships, advanced aggregation, and secure environment configuration.

## 🚀 Features
- **Level 1:** Secure MongoDB Atlas Cloud connection using Mongoose.
- **Level 2:** Full CRUD functionality for Blog Posts (Create, Read, Delete).
- **Level 3:** - **Data Relationships:** Linked Posts with Authors (Users) using `ObjectId` references.
  - **Population:** Integrated `.populate()` to fetch author details dynamically.
  - **Advanced Aggregation:** Custom endpoint to fetch the top 3 most recent posts.

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Cloud)
- **ORM:** Mongoose
- **Environment Management:** Dotenv

## 📂 Project Structure
- `models/User.js`: Schema for Author details.
- `models/Post.js`: Schema for Blog content with Author relationship.
- `server.js`: Main entry point with API routes and connection logic.
- `.env`: (Secret) Contains Database URI and Port.

## ⚙️ Setup Instructions
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file based on the `.env.example`.
4. Run `node server.js` to start the server.

## 📡 API Endpoints
- `POST /users` - Create a new author.
- `POST /posts` - Create a blog post (requires authorId).
- `GET /posts` - Fetch all posts with author details.
- `GET /posts/recent` - Fetch the 3 latest posts.
- `DELETE /posts/:id` - Remove a post from the database.