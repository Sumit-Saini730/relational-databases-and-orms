# Express + PostgreSQL Authentication API

A backend authentication and posts API built using Express.js and PostgreSQL with raw SQL queries (without ORM).

## Features

- User authentication
- PostgreSQL integration using `pg`
- Raw SQL queries
- Parameterized queries
- CRUD operations for posts
- Dynamic update queries
- REST API architecture
- Environment variables with dotenv
- Modular folder structure

---

# Tech Stack

- Node.js
- Express.js
- PostgreSQL
- pg
- dotenv
- bcrypt
- JWT

---

# Folder Structure

```bash
src/
├── config/
├── controllers/
├── database/
├── middleware/
├── models/
├── routes/
└── server.js
```

---

# Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

Move into the project directory:

```bash
cd project-name
```

Install dependencies:

```bash
npm install
```

---

# Environment Variables

Create a `.env` file:

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secret_key
```

---

# Run the Server

```bash
npm run dev
```

---

# API Endpoints

## Auth Routes

### Register User

```http
POST /api/auth/register
```

### Login User

```http
POST /api/auth/login
```

---

## Post Routes

### Create Post

```http
POST /api/posts
```

### Get All Posts

```http
GET /api/posts
```

### Update Post

```http
PATCH /api/posts/:id
```

### Delete Post

```http
DELETE /api/posts/:id
```

---

# What I Learned

- PostgreSQL setup and integration
- SQL queries in Express
- Parameterized queries
- Dynamic update queries
- Authentication flow
- Database relationships
- CRUD operations
- REST API structuring

---

# Future Improvements

- Add refresh tokens
- Add role-based authorization
- Add validation
- Learn Prisma ORM
- Learn Knex Query Builder
- Add pagination
- Add comments and likes

---

# Author

Sumit Saini
