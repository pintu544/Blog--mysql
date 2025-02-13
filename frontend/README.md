

## Overview

The Blog App is a full-stack blog application built with Node.js, Express, MySQL, and React. The backend handles user authentication, file uploads, and CRUD operations for posts, while the frontend provides a modern interface for interacting with the blog.

## Features

- User Registration and Authentication with JWT and bcrypt
- CRUD operations for blog posts
- Image upload functionality using Multer
- Responsive UI built with React and React Router

## Project Structure

/api ├── controllers │ ├── auth.js │ └── post.js ├── db.js ├── index.js ├── routes ├── auth.js └── posts.js

/client ├── public │ └── upload/ // Directory for uploaded images ├── src │ ├── pages │ │ ├── Register.jsx │ │ ├── Login.jsx │ │ └── Home.jsx │ └── App.js └──

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14.x or later)
- [npm](https://www.npmjs.com/) (or yarn)
- [MySQL](https://www.mysql.com/) Server

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/youtube2022-blog-app.git
   cd youtube2022-blog-app
   ```

API Endpoints
Authentication
POST /api/auth/register: Register a new user.
POST /api/auth/login: Login a user.
POST /api/auth/logout: Logout the current user.
Posts
GET /api/posts: Retrieve all posts (or posts by category using query parameters).
GET /api/posts/:id: Retrieve a single post by id.
POST /api/posts: Create a new post (requires authentication).
PUT /api/posts/:id: Update an existing post (requires authentication).
DELETE /api/posts/:id: Delete a post (requires authentication).
File Upload

POST /api/upload: Upload an image file. The file is stored in upload and the endpoint returns the filename.
Troubleshooting
Database Connection Issues:
Ensure your MySQL credentials in db.js are correct. If you encounter authentication protocol errors, consider configuring your MySQL user to use mysql_native_password.

File Upload Errors:
Verify that the upload directory exists; if not, create it manually or implement code to check and create the directory at runtime.
