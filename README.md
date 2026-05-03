# ⚖️ Wakil — Legal Consultation Platform

<p align="center">
  <img src="https://img.shields.io/badge/Stack-MERN-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Auth-JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />
  <img src="https://img.shields.io/badge/Frontend-React%2019%20%2B%20Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
</p>

> **Wakil** (وکیل — Urdu/Arabic for *Lawyer*) is a full-stack legal consultation platform where clients can browse lawyers, book appointments, track their legal cases, and read legal blogs — all from one modern interface. Admins can manage users, cases, appointments, and blog content through a dedicated dashboard.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Environment Variables](#environment-variables)
  - [Installation](#installation)
  - [Running the App](#running-the-app)
- [Authentication & Authorization](#-authentication--authorization)
- [API Reference](#-api-reference)
  - [Auth Endpoints](#1-auth-endpoints)
  - [Appointment Endpoints](#2-appointment-endpoints)
  - [Case Endpoints](#3-case-endpoints)
  - [Blog Endpoints](#4-blog-endpoints)
  - [User Endpoints](#5-user-endpoints)
- [Data Models](#-data-models)
- [Frontend Pages & Routes](#-frontend-pages--routes)
- [Role Matrix](#-role-matrix)
- [CORS Configuration](#-cors-configuration)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Authentication** | JWT-based register/login with role-based access control |
| 👨‍⚖️ **Lawyer Directory** | Browse all available lawyers with profiles |
| 📅 **Appointment Booking** | Multi-step flow: select lawyer → pick date/time → confirm |
| 📁 **Case Management** | Admins create cases; clients track progress & add notes |
| 📝 **Legal Blogs** | Public blog listing with full detail pages; admin CRUD |
| 🛡️ **Admin Dashboard** | Manage appointments, blogs, cases, and users |
| 📌 **My Cases** | Clients can view their own assigned cases |
| 🗺️ **Contact + Map** | Contact page with interactive embedded map |

---

## 🛠️ Tech Stack

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Node.js | LTS | Runtime |
| Express | ^5.2.1 | Web framework |
| MongoDB + Mongoose | ^9.5.0 | Database & ODM |
| JSON Web Token | ^9.0.3 | Authentication |
| bcryptjs | ^3.0.3 | Password hashing |
| cors | ^2.8.6 | Cross-origin resource sharing |
| cookie-parser | ^1.4.7 | Cookie handling |
| dotenv | ^17.4.2 | Environment variable management |
| nodemon | ^3.1.14 | Dev hot reload |

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | ^19.2.4 | UI library |
| Vite | ^8.0.1 | Build tool & dev server |
| React Router DOM | ^7.13.2 | Client-side routing |
| Axios | ^1.15.2 | HTTP client with interceptors |
| Tailwind CSS | ^4.2.2 | Utility-first styling |

---

## 📁 Project Structure

```
Wakil_project/
├── backend/
│   ├── server.js                   # Entry point — starts Express server
│   ├── package.json
│   ├── .env                        # Environment variables (not committed)
│   └── src/
│       ├── app.js                  # Express app config, middleware, routes
│       ├── db/                     # MongoDB connection
│       ├── models/
│       │   ├── user.model.js       # User schema (client | lawyer | admin)
│       │   ├── appointment.model.js
│       │   ├── case.model.js
│       │   └── blog.model.js
│       ├── controllers/
│       │   ├── auth.controller.js
│       │   ├── appointment.controller.js
│       │   ├── case.controller.js
│       │   ├── blog.controller.js
│       │   └── user.controller.js
│       ├── routes/
│       │   ├── auth.routes.js
│       │   ├── appointment.routes.js
│       │   ├── case.routes.js
│       │   ├── blog.routes.js
│       │   └── user.routes.js
│       ├── middleware/
│       │   ├── auth.middleware.js  # JWT verify → attaches req.user
│       │   ├── role.middleware.js  # Role-based access guard
│       │   └── error.middleware.js
│       ├── utils/
│       │   └── generateToken.js   # Creates signed JWT
│       └── constants/
│
└── Frontend/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── main.jsx               # React DOM entry
        ├── App.jsx                # Router + AuthProvider setup
        ├── index.css / App.css
        ├── api/
        │   ├── api.js             # Axios instance + auth interceptor
        │   ├── blogService.js
        │   ├── appointmentService.js
        │   └── caseService.js
        ├── context/
        │   └── AuthContext.jsx    # Global auth state
        ├── components/
        │   ├── Navbar.jsx
        │   └── ProtectedRoute.jsx
        ├── pages/
        │   ├── WakilLogin.jsx
        │   ├── WakilSignup.jsx
        │   ├── PracticeAreas.jsx
        │   ├── OurLawyers.jsx
        │   ├── SelectLawyer.jsx
        │   ├── SelectDateTime.jsx
        │   ├── BookingConfirmed.jsx
        │   ├── MyCases.jsx
        │   ├── CaseDetails.jsx
        │   ├── BlogList.jsx
        │   ├── BlogDetail.jsx
        │   ├── ClientProfile.jsx
        │   ├── AdminDashboard.jsx
        │   ├── LawyerManagement.jsx
        │   ├── AboutWakil.jsx
        │   ├── ContactUs.jsx
        │   └── ContactUsWithMap.jsx
        └── utils/
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) (local instance or [MongoDB Atlas](https://www.mongodb.com/atlas))
- [Git](https://git-scm.com/)

---

### Environment Variables

Create a `.env` file inside the `backend/` directory:

```env
# backend/.env

PORT=5000
MONGO_URI=mongodb://localhost:27017/wakil
JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=development
```

> ⚠️ **Never commit `.env` to version control.** It is already in `.gitignore`.

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port the Express server runs on | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/wakil` |
| `JWT_SECRET` | Secret key used to sign JWTs | `mysecret123` |
| `NODE_ENV` | Environment mode | `development` |

---

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/your-username/wakil.git
cd wakil
```

**2. Install backend dependencies**
```bash
cd backend
npm install
```

**3. Install frontend dependencies**
```bash
cd ../Frontend
npm install
```

---

### Running the App

**Start the backend** (runs on `http://localhost:5000`):
```bash
cd backend
npm run dev
```

**Start the frontend** (runs on `http://localhost:5173`):
```bash
cd Frontend
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

---

## 🔐 Authentication & Authorization

Wakil uses **JWT (JSON Web Token)** for stateless authentication and a **role-based access control (RBAC)** system.

### How It Works

1. On login/register, the server returns a **signed JWT**.
2. The frontend stores it in `localStorage` and attaches it to every request via an **Axios interceptor**:
   ```js
   // Frontend/src/utils/api.js
   API.interceptors.request.use((req) => {
     const token = localStorage.getItem("token");
     if (token) req.headers.Authorization = `Bearer ${token}`;
     return req;
   });
   ```
3. The backend `auth.middleware.js` verifies the token and attaches `req.user` to the request.
4. The `role.middleware.js` then checks if the user has the required role.

### Roles

| Role | Description |
|---|---|
| `client` | Default role. Can book appointments, view their cases. |
| `lawyer` | Can view all appointments & cases assigned to them. |
| `admin` | Full access — manage users, cases, appointments, and blogs. |

---

## 📡 API Reference

**Base URL:** `http://localhost:5000/api`

> 🔒 Routes marked with **[Auth]** require a valid `Authorization: Bearer <token>` header.
> 🛡️ Routes marked with a role require that the authenticated user has that role.

---

### 1. Auth Endpoints

**Base path:** `/api/auth`

---

#### `POST /api/auth/register`
Register a new user.

**Access:** Public

**Request Body:**
```json
{
  "name": "Aryan Sharma",
  "email": "aryan@example.com",
  "password": "password123",
  "role": "client"
}
```

**Success Response `201`:**
```json
{
  "msg": "User registered",
  "token": "<jwt_token>",
  "user": {
    "_id": "64abc...",
    "name": "Aryan Sharma",
    "email": "aryan@example.com",
    "role": "client",
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**
| Status | Message |
|---|---|
| `400` | `{ "msg": "User already exists" }` |
| `500` | `{ "msg": "<error message>" }` |

---

#### `POST /api/auth/login`
Authenticate an existing user.

**Access:** Public

**Request Body:**
```json
{
  "email": "aryan@example.com",
  "password": "password123"
}
```

**Success Response `200`:**
```json
{
  "msg": "Login successful",
  "token": "<jwt_token>",
  "user": {
    "_id": "64abc...",
    "name": "Aryan Sharma",
    "email": "aryan@example.com",
    "role": "client"
  }
}
```

**Error Responses:**
| Status | Message |
|---|---|
| `400` | `{ "msg": "Invalid credentials" }` |

---

#### `GET /api/auth/me`
Get the currently authenticated user's profile.

**Access:** 🔒 [Auth]

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response `200`:**
```json
{
  "_id": "64abc...",
  "name": "Aryan Sharma",
  "email": "aryan@example.com",
  "role": "client"
}
```

---

#### `GET /api/auth/admin`
Test admin-only access.

**Access:** 🔒 [Auth] 🛡️ `admin`

**Success Response `200`:**
```
Admin access granted
```

---

### 2. Appointment Endpoints

**Base path:** `/api/appointments`

---

#### `POST /api/appointments`
Book a new appointment with a lawyer.

**Access:** 🔒 [Auth] — any authenticated user (client)

**Request Body:**
```json
{
  "lawyer": "64xyz...",
  "date": "2025-06-15T10:30:00.000Z"
}
```

**Success Response `201`:**
```json
{
  "_id": "64appt...",
  "client": "64abc...",
  "lawyer": "64xyz...",
  "date": "2025-06-15T10:30:00.000Z",
  "status": "pending",
  "createdAt": "2025-01-01T00:00:00.000Z"
}
```

---

#### `GET /api/appointments/my`
Get all appointments for the currently logged-in client.

**Access:** 🔒 [Auth]

**Success Response `200`:**
```json
[
  {
    "_id": "64appt...",
    "lawyer": { "_id": "64xyz...", "name": "Ahmed Khan", "email": "ahmed@law.com" },
    "date": "2025-06-15T10:30:00.000Z",
    "status": "pending"
  }
]
```

---

#### `GET /api/appointments`
Get all appointments in the system.

**Access:** 🔒 [Auth] 🛡️ `admin` or `lawyer`

**Success Response `200`:**
```json
[
  {
    "_id": "64appt...",
    "client": { "_id": "64abc...", "name": "Aryan Sharma", "email": "aryan@example.com" },
    "lawyer": { "_id": "64xyz...", "name": "Ahmed Khan", "email": "ahmed@law.com" },
    "date": "2025-06-15T10:30:00.000Z",
    "status": "pending"
  }
]
```

---

#### `PUT /api/appointments/:id`
Update the status of an appointment.

**Access:** 🔒 [Auth] 🛡️ `admin` or `lawyer`

**URL Params:**
| Param | Type | Description |
|---|---|---|
| `id` | `ObjectId` | Appointment ID |

**Request Body:**
```json
{
  "status": "confirmed"
}
```

> Valid status values: `pending`, `confirmed`, `cancelled`

**Success Response `200`:**
```json
{
  "_id": "64appt...",
  "status": "confirmed"
}
```

**Error Responses:**
| Status | Message |
|---|---|
| `404` | `{ "msg": "Appointment not found" }` |

---

### 3. Case Endpoints

**Base path:** `/api/cases`

---

#### `POST /api/cases`
Create a new legal case.

**Access:** 🔒 [Auth] 🛡️ `admin`

**Request Body:**
```json
{
  "title": "Property Dispute 2025",
  "description": "Dispute regarding inheritance of land in Punjab.",
  "client": "64abc...",
  "lawyer": "64xyz..."
}
```

**Success Response `201`:**
```json
{
  "_id": "64case...",
  "title": "Property Dispute 2025",
  "description": "Dispute regarding inheritance of land in Punjab.",
  "client": "64abc...",
  "lawyer": "64xyz...",
  "status": "open",
  "notes": [],
  "createdAt": "2025-01-01T00:00:00.000Z"
}
```

---

#### `GET /api/cases`
Get all cases in the system.

**Access:** 🔒 [Auth] 🛡️ `admin` or `lawyer`

**Success Response `200`:**
```json
[
  {
    "_id": "64case...",
    "title": "Property Dispute 2025",
    "status": "open",
    "client": { "name": "Aryan Sharma", "email": "aryan@example.com" },
    "lawyer": { "name": "Ahmed Khan", "email": "ahmed@law.com" }
  }
]
```

---

#### `GET /api/cases/my`
Get all cases belonging to the currently logged-in client.

**Access:** 🔒 [Auth]

**Success Response `200`:**
```json
[
  {
    "_id": "64case...",
    "title": "Property Dispute 2025",
    "status": "in-progress",
    "lawyer": { "name": "Ahmed Khan", "email": "ahmed@law.com" },
    "notes": [
      { "text": "Hearing scheduled for July.", "createdAt": "2025-06-01T00:00:00.000Z" }
    ]
  }
]
```

---

#### `PUT /api/cases/:id`
Update a case's title, description, status, or assigned lawyer.

**Access:** 🔒 [Auth] 🛡️ `admin` or `lawyer`

**URL Params:**
| Param | Type | Description |
|---|---|---|
| `id` | `ObjectId` | Case ID |

**Request Body (all fields optional):**
```json
{
  "title": "Updated Title",
  "description": "Updated description.",
  "status": "in-progress",
  "lawyer": "64newlawyer..."
}
```

> Valid status values: `open`, `in-progress`, `closed`

**Success Response `200`:** Updated case object.

---

#### `DELETE /api/cases/:id`
Delete a case permanently.

**Access:** 🔒 [Auth] 🛡️ `admin`

**URL Params:**
| Param | Type | Description |
|---|---|---|
| `id` | `ObjectId` | Case ID |

**Success Response `200`:**
```json
{ "msg": "Case deleted" }
```

**Error Responses:**
| Status | Message |
|---|---|
| `404` | `{ "msg": "Case not found" }` |

---

#### `POST /api/cases/:id/notes`
Add a note to an existing case.

**Access:** 🔒 [Auth] — any authenticated user

**URL Params:**
| Param | Type | Description |
|---|---|---|
| `id` | `ObjectId` | Case ID |

**Request Body:**
```json
{
  "text": "Client submitted all required documents."
}
```

**Success Response `200`:** Updated case object with the new note appended.

---

### 4. Blog Endpoints

**Base path:** `/api/blogs`

---

#### `GET /api/blogs`
Retrieve all published blog posts.

**Access:** 🌍 Public

**Success Response `200`:**
```json
[
  {
    "_id": "64blog...",
    "title": "Understanding Property Law in Pakistan",
    "content": "...",
    "author": { "_id": "64admin...", "name": "Admin" },
    "createdAt": "2025-01-15T00:00:00.000Z"
  }
]
```

---

#### `GET /api/blogs/:id`
Retrieve a single blog post by ID.

**Access:** 🌍 Public

**URL Params:**
| Param | Type | Description |
|---|---|---|
| `id` | `ObjectId` | Blog post ID |

**Success Response `200`:** Single blog object.

**Error Responses:**
| Status | Message |
|---|---|
| `404` | `{ "msg": "Blog not found" }` |

---

#### `POST /api/blogs`
Create a new blog post.

**Access:** 🔒 [Auth] 🛡️ `admin`

**Request Body:**
```json
{
  "title": "Top 5 Legal Rights Every Pakistani Citizen Should Know",
  "content": "Full article content here..."
}
```

**Success Response `201`:** Created blog object with `author` set to the logged-in admin.

---

#### `PUT /api/blogs/:id`
Update an existing blog post.

**Access:** 🔒 [Auth] 🛡️ `admin`

**URL Params:**
| Param | Type | Description |
|---|---|---|
| `id` | `ObjectId` | Blog post ID |

**Request Body (all optional):**
```json
{
  "title": "Updated Title",
  "content": "Updated content..."
}
```

**Success Response `200`:** Updated blog object.

---

#### `DELETE /api/blogs/:id`
Delete a blog post.

**Access:** 🔒 [Auth] 🛡️ `admin`

**URL Params:**
| Param | Type | Description |
|---|---|---|
| `id` | `ObjectId` | Blog post ID |

**Success Response `200`:**
```json
{ "msg": "Blog deleted" }
```

---

### 5. User Endpoints

**Base path:** `/api/users`

> Currently a placeholder — user management features are handled via Auth endpoints and the Admin Dashboard UI.

---

## 🗃️ Data Models

### User
```js
{
  name:      String (required),
  email:     String (required, unique),
  password:  String (required, hashed),
  role:      Enum ["admin", "lawyer", "client"]  // default: "client"
  createdAt: Date,
  updatedAt: Date
}
```

### Appointment
```js
{
  client:    ObjectId → User (required),
  lawyer:    ObjectId → User (required),
  date:      Date (required),
  status:    Enum ["pending", "confirmed", "cancelled"]  // default: "pending"
  createdAt: Date,
  updatedAt: Date
}
```

### Case
```js
{
  title:       String (required),
  description: String,
  client:      ObjectId → User (required),
  lawyer:      ObjectId → User,
  status:      Enum ["open", "in-progress", "closed"]  // default: "open"
  notes: [
    {
      text:      String,
      createdAt: Date  // default: Date.now
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

### Blog
```js
{
  title:     String (required),
  content:   String (required),
  author:    ObjectId → User,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🖥️ Frontend Pages & Routes

| Route | Page | Access |
|---|---|---|
| `/` | Practice Areas | Public |
| `/practice-areas` | Practice Areas | Public |
| `/lawyers` | Our Lawyers | Public |
| `/blogs` | Blog List | Public |
| `/blog/:id` | Blog Detail | Public |
| `/contact` | Contact Us | Public |
| `/contact-map` | Contact With Map | Public |
| `/about` | About Wakil | Public |
| `/login` | Login | Public |
| `/signup` | Signup | Public |
| `/client-profile` | Client Profile | 🔒 Auth |
| `/my-cases` | My Cases | 🔒 Auth |
| `/case-details` | Case Details | 🔒 Auth |
| `/select-lawyer` | Select Lawyer | 🔒 Auth |
| `/schedule` | Select Date & Time | 🔒 Auth |
| `/booking-confirmed` | Booking Confirmed | 🔒 Auth |
| `/admin/dashboard` | Admin Dashboard | 🔒 Auth |
| `/admin/lawyers` | Lawyer Management | 🔒 Auth |
| `*` | Redirect to `/` | — |

---

## 🧭 Role Matrix

| Action | Client | Lawyer | Admin |
|---|:---:|:---:|:---:|
| Register / Login | ✅ | ✅ | ✅ |
| View public blogs | ✅ | ✅ | ✅ |
| Book appointment | ✅ | ❌ | ❌ |
| View own appointments | ✅ | ❌ | ❌ |
| View all appointments | ❌ | ✅ | ✅ |
| Update appointment status | ❌ | ✅ | ✅ |
| View own cases | ✅ | ❌ | ❌ |
| View all cases | ❌ | ✅ | ✅ |
| Create case | ❌ | ❌ | ✅ |
| Update case | ❌ | ✅ | ✅ |
| Delete case | ❌ | ❌ | ✅ |
| Add note to case | ✅ | ✅ | ✅ |
| Create / Edit / Delete blog | ❌ | ❌ | ✅ |

---

## 🌐 CORS Configuration

The backend is configured to accept requests from both Vite's default port and port 3000:

```js
// backend/src/app.js
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
}));
```

If you deploy the frontend to a different origin, add it to the `origin` array.

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "feat: add my feature"`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

---


