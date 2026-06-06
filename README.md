# Modern Login & Registration System with JWT & Google OAuth

A premium full-stack login and registration application featuring a beautiful glassmorphic 3D frontend interface, secure JWT authentication, and Google Sign-In integration.

---

## Features

### 🎨 Frontend UI
- **Glassmorphism Design**: Sleek translucent cards with blurry backdrops and high-contrast ambient highlights.
- **3D Tilt Effect**: Interactive cards that dynamically tilt on hover and mousemove events.
- **Micro-Animations & Transitions**: Smooth interactive transitions between the Login and Registration states.
- **Toast Notifications**: In-app feedback popups for success and failure actions.
- **Google Sign-In integration**: Embedded auth credentials request popup using Google Identity Services SDK.

### ⚙️ Backend API
- **Node.js & Express**: Modern ESM modules code pattern.
- **JWT-Based Authentication**: Secure stateless authentication using JSON Web Tokens.
- **Password Hashing**: Automatic secure password hashing using `bcryptjs` before storage in database.
- **Input Validation**: Robust request payload check using `express-validator`.
- **Google Token Verification**: Backend verification of ID tokens using official `google-auth-library`.
- **Custom DNS Override**: Programmatic fallback configuration (`8.8.8.8`, `8.8.4.4`) to resolve the Node.js `querySrv ECONNREFUSED` error common with Jio Fiber and other ISP DNS setups.

---

## Project Structure

```
login-project/
├── config/
│   └── db.js         # MongoDB database connection configuration (with custom DNS bypass)
├── middleware/
│   └── auth.js       # JWT validation middleware to protect private API routes
├── models/
│   └── User.js       # Mongoose User database schema (with automatic password hashing hooks)
├── public/
│   └── index.html    # Glassmorphism HTML page with frontend interactive scripts
├── routes/
│   └── auth.js       # Authentication endpoints (Register, Login, Google Auth, and User Profile)
├── .env              # Environment configurations (Port, database URIs, keys - git-ignored)
├── .gitignore        # Version control exclude patterns
├── package.json      # Dependencies and scripts definitions
└── server.js         # Express main application setup and server bootstrap
```

---

## Requirements

- **Node.js** (v18 or higher recommended)
- **MongoDB Atlas Database cluster** (or a local MongoDB instance)
- **Google Developer Console Client ID** (for Google Sign-In features)

---

## Installation & Setup

1. **Navigate to the project directory**:
   ```bash
   cd login-project
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create/edit a `.env` file in the `login-project/` folder:
   ```env
   PORT=1000
   MONGO_URI=mongodb+srv://<USERNAME>:<PASSWORD>@cluster0.jjimych.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID_HERE
   ```

---

## Running the Application

### Start Production Server
```bash
npm start
```

### Start Development Server (using nodemon)
```bash
npm run dev
```

The server will initialize on: **http://localhost:1000** (or the port defined in `.env`).

---

## API Documentation

### Public Endpoints

#### `POST /api/auth/register`
Creates a new local user.
- **Body Request Payload**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```
- **Success Response (201)**:
  ```json
  {
    "success": true,
    "message": "Registration successful!",
    "token": "eyJhbGciOi...",
    "user": {
      "id": "603f...",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2026-06-06T11:42:00.000Z"
    }
  }
  ```

#### `POST /api/auth/login`
Authenticates user credentials.
- **Body Request Payload**:
  ```json
  {
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```
- **Success Response (200)**:
  ```json
  {
    "success": true,
    "message": "Login successful!",
    "token": "eyJhbGciOi...",
    "user": {
      "id": "603f...",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2026-06-06T11:42:00.000Z"
    }
  }
  ```

#### `POST /api/auth/google`
Authenticates a user via Google credentials popup.
- **Body Request Payload**:
  ```json
  {
    "credential": "GOOGLE_ID_TOKEN_FROM_POPUP"
  }
  ```
- **Success Response (200)**:
  ```json
  {
    "success": true,
    "message": "Google sign-in successful!",
    "token": "eyJhbGciOi...",
    "user": {
      "id": "603f...",
      "name": "John Doe",
      "email": "john@example.com",
      "avatar": "https://lh3.googleusercontent.com/...",
      "createdAt": "2026-06-06T11:42:00.000Z"
    }
  }
  ```

---

### Private/Protected Endpoints

#### `GET /api/auth/profile`
Retrieves the logged-in user profile.
- **Headers**:
  `Authorization: Bearer <TOKEN>`
- **Success Response (200)**:
  ```json
  {
    "success": true,
    "user": {
      "id": "603f...",
      "name": "John Doe",
      "email": "john@example.com",
      "avatar": null,
      "createdAt": "2026-06-06T11:42:00.000Z"
    }
  }
  ```
