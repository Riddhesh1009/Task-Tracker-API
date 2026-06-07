# Collaborative Task Management API

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?style=for-the-badge&logo=sequelize&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white)

A robust, enterprise-grade backend RESTful API built with Node.js, Express, and PostgreSQL (via Sequelize ORM). This system acts as the backbone for a collaborative project workspace, allowing users to register accounts, spin up operational teams, isolate project tasks, assign work, and discuss progression through internal comments and attachments.

---

## 📋 Table of Contents
- [Features](#-features--implemented-user-stories)
- [Tech Stack](#️-tech-stack--dependencies)
- [Getting Started](#-getting-started)
- [Project Architecture](#-project-architecture)
- [API Documentation](#-api-route-documentation)

## 🚀 Features & Implemented User Stories
- **Secure Authentication & Management:** User registration, secure password hashing (`bcryptjs`), persistent JWT session token allocation, and personal profile modification endpoints.
- **Relational Data Mapping:** Rigorous data integrity using PostgreSQL Foreign Key associations linking Users, Teams, Tasks, Comments, and Attachments.
- **Dynamic Queries:** Robust task search engine featuring case-insensitive pattern matching (`iLike`), status-based filtration parameters, and structured timestamp/due-date sorting.
- **Team Workspace Architecture:** Granular workspace creation allowing project owners to seamlessly invite colleagues into isolated team networks.
- **Collaboration Mechanics:** In-task conversation threading via comments and multi-upload metadata attachments.

---

## 🛠️ Tech Stack & Dependencies

- **Runtime Environment:** Node.js (v18+)
- **Backend Framework:** Express.js
- **Database Architecture:** PostgreSQL
- **Object-Relational Mapping (ORM):** Sequelize (utilizing `pg` and `pg-hstore`)
- **Cryptography & Security:** JSON Web Tokens (JWT), BcryptJS

---

## 🏁 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **PostgreSQL** instance running locally or in the cloud.

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd task-master
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env` file in the root directory and copy the contents from `.env.example`.
   ```bash
   cp .env.example .env
   ```

| Variable | Description | Default |
| :--- | :--- | :--- |
| `PORT` | Port for the server to run on | `5001` |
| `DB_NAME` | Name of the PostgreSQL database | `task_tracker_db` |
| `JWT_SECRET` | Secret key for signing JWT tokens | `your_secret` |

4. **Run the application:**
   ```bash
   # Development mode with nodemon
   npm run dev
   ```

---

## 🏗️ Project Architecture

The application adopts a modular, feature-based Model-View-Controller (MVC) architectural pattern:

```text
task-manager-backend/
├── config/             # Database connectivity & Sequelize engine setup
├── controllers/        # Express application handlers (business logic layer)
├── middleware/         # Security authentication guards & payload verification
├── models/             # Sequelize schemas & explicit table associations
├── routes/             # REST API endpoint route decoupling
├── .env                # Runtime environment parameters (Git Ignored)
├── package.json        # Project Manifest & configuration mappings
└── server.js           # Server application initialization and synchronization entrypoint



Here is your API documentation presented cleanly in Markdown. This is perfect to append to your main `README.md` or keep in a separate `API.md` file so anyone interacting with your backend knows exactly how to format their HTTP requests.

---

# 🌐 API Route Documentation

### Base URL

```text
http://localhost:5001/api

```

### Authentication Header

For all routes marked with **🔒 Private**, you must include the JWT token in the HTTP headers:

```text
Authorization: Bearer <your_jwt_token_here>

```

---

## 🔑 Authentication & Profile Management

### 1. User Registration

* **Endpoint:** `POST /auth/register`
* **Access:** Public
* **Headers:** `Content-Type: application/json`
* **Request Body:**

```json
{
  "name": "Alex Mercer",
  "email": "alex@example.com",
  "password": "SecurePassword123"
}

```

* **Success Response (`201 Created`):**

```json
{
  "id": "e3b0c442-98fc-4c14-9c22-b891e5b1d5d1",
  "name": "Alex Mercer",
  "email": "alex@example.com"
}

```

### 2. User Login

* **Endpoint:** `POST /auth/login`
* **Access:** Public
* **Headers:** `Content-Type: application/json`
* **Request Body:**

```json
{
  "email": "alex@example.com",
  "password": "SecurePassword123"
}

```

* **Success Response (`200 OK`):**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "e3b0c442-98fc-4c14-9c22-b891e5b1d5d1",
    "name": "Alex Mercer",
    "email": "alex@example.com"
  }
}

```

### 3. Get User Profile

* **Endpoint:** `GET /auth/profile`
* **Access:** 🔒 Private
* **Success Response (`200 OK`):**

```json
{
  "id": "e3b0c442-98fc-4c14-9c22-b891e5b1d5d1",
  "name": "Alex Mercer",
  "email": "alex@example.com",
  "createdAt": "2026-06-06T10:00:00.000Z",
  "updatedAt": "2026-06-06T10:00:00.000Z"
}

```

### 4. Update Profile

* **Endpoint:** `PUT /auth/profile`
* **Access:** 🔒 Private
* **Request Body:** *(All fields optional)*

```json
{
  "name": "Alex J. Mercer",
  "password": "MyNewPassword456"
}

```

* **Success Response (`200 OK`):**

```json
{
  "message": "Profile updated successfully"
}

```

---

## 👥 Team Management

### 1. Create a Team

* **Endpoint:** `POST /teams`
* **Access:** 🔒 Private
* **Request Body:**

```json
{
  "name": "Alpha Project Development"
}

```

* **Success Response (`201 Created`):**

```json
{
  "id": "7ca50442-78bc-4c14-9c22-c891e5b1d5d9",
  "name": "Alpha Project Development",
  "updatedAt": "2026-06-06T10:15:00.000Z",
  "createdAt": "2026-06-06T10:15:00.000Z"
}

```

### 2. Invite User to Team

* **Endpoint:** `POST /teams/:teamId/invite`
* **Access:** 🔒 Private
* **Request Body:**

```json
{
  "email": "colleague@example.com"
}

```

* **Success Response (`200 OK`):**

```json
{
  "message": "Successfully added colleague@example.com to team."
}

```

---

## 📋 Task Management

### 1. Create a Task

* **Endpoint:** `POST /tasks`
* **Access:** 🔒 Private
* **Request Body:**

```json
{
  "title": "Implement JWT Middleware",
  "description": "Secure the API gateways using token validation patterns.",
  "dueDate": "2026-06-15T18:00:00.000Z",
  "teamId": "7ca50442-78bc-4c14-9c22-c891e5b1d5d9",
  "assignedToId": "e3b0c442-98fc-4c14-9c22-b891e5b1d5d1"
}

```

* **Success Response (`201 Created`):**

```json
{
  "id": "b1a03452-98fc-4c14-9c22-b891e5b1d5c2",
  "title": "Implement JWT Middleware",
  "description": "Secure the API gateways using token validation patterns.",
  "status": "open",
  "dueDate": "2026-06-15T18:00:00.000Z",
  "TeamId": "7ca50442-78bc-4c14-9c22-c891e5b1d5d9",
  "assignedToId": "e3b0c442-98fc-4c14-9c22-b891e5b1d5d1",
  "updatedAt": "2026-06-06T10:30:00.000Z",
  "createdAt": "2026-06-06T10:30:00.000Z"
}

```

### 2. Get Tasks (With Filtering, Search, and Sort)

* **Endpoint:** `GET /tasks`
* **Access:** 🔒 Private
* **Supported Query Parameters:**
* `status`: Filters by state (`open`, `in-progress`, `completed`)
* `search`: Case-insensitive search inside titles/descriptions
* `sortBy`: Field to order by (e.g., `dueDate`, `createdAt`)
* `order`: Direction of sorting (`ASC` or `DESC`)


* **Example URL:** `/api/tasks?status=open&search=JWT&sortBy=dueDate&order=ASC`
* **Success Response (`200 OK`):**

```json
[
  {
    "id": "b1a03452-98fc-4c14-9c22-b891e5b1d5c2",
    "title": "Implement JWT Middleware",
    "description": "Secure the API gateways using token validation patterns.",
    "status": "open",
    "dueDate": "2026-06-15T18:00:00.000Z",
    "createdAt": "2026-06-06T10:30:00.000Z",
    "Assignee": {
      "id": "e3b0c442-98fc-4c14-9c22-b891e5b1d5d1",
      "name": "Alex Mercer",
      "email": "alex@example.com"
    }
  }
]

```

### 3. Update a Task (Assign, Change Status, or Edit Content)

* **Endpoint:** `PUT /tasks/:id`
* **Access:** 🔒 Private
* **Request Body:** *(Send only fields you wish to change)*

```json
{
  "status": "completed"
}

```

* **Success Response (`200 OK`):**

```json
{
  "id": "b1a03452-98fc-4c14-9c22-b891e5b1d5c2",
  "title": "Implement JWT Middleware",
  "description": "Secure the API gateways using token validation patterns.",
  "status": "completed",
  "dueDate": "2026-06-15T18:00:00.000Z"
}

```

---

## 💬 Collaboration

### 1. Add Comment to a Task

* **Endpoint:** `POST /tasks/:taskId/comments`
* **Access:** 🔒 Private
* **Request Body:**

```json
{
  "text": "Code optimization complete. Ready for review."
}

```

* **Success Response (`201 Created`):**

```json
{
  "id": "f5c09811-12fc-4c14-9c22-b891e5b1d5f9",
  "text": "Code optimization complete. Ready for review.",
  "TaskId": "b1a03452-98fc-4c14-9c22-b891e5b1d5c2",
  "UserId": "e3b0c442-98fc-4c14-9c22-b891e5b1d5d1",
  "createdAt": "2026-06-06T11:00:00.000Z"
}

```

### 2. Add Attachment to a Task

* **Endpoint:** `POST /tasks/:taskId/attachments`
* **Access:** 🔒 Private
* **Request Body:**

```json
{
  "fileName": "architecture-diagram.png",
  "fileUrl": "https://storage.cdn.com/uploads/architecture-diagram.png"
}

```

* **Success Response (`201 Created`):**

```json
{
  "id": "a2b09188-34fc-4c14-9c22-b891e5b1d5a1",
  "fileName": "architecture-diagram.png",
  "fileUrl": "https://storage.cdn.com/uploads/architecture-diagram.png",
  "TaskId": "b1a03452-98fc-4c14-9c22-b891e5b1d5c2",
  "createdAt": "2026-06-06T11:05:00.000Z"
}

```

---