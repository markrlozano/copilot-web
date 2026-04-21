# 🔐 Auth App - Full-Stack Web Application

A modern, full-stack web application built with Express.js, React, SQLite, and JWT authentication. This is a monorepo project demonstrating best practices for authentication, todo management, and secure API design.

---

## 📋 Project Overview

**Auth App** is a comprehensive full-stack application designed to showcase:

- **Backend**: Express.js REST API with JWT-based authentication
- **Frontend**: React single-page application with responsive UI
- **Database**: SQLite for lightweight, file-based data persistence
- **Authentication**: JSON Web Tokens (JWT) for secure user sessions
- **Architecture**: Monorepo structure combining frontend and backend in one repository

This project demonstrates modern web development practices including:
- Secure password hashing with bcrypt
- Token-based authentication flows
- RESTful API design
- React hooks and state management
- Environment-based configuration
- Development and production workflows

---

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14.0.0 or higher) - Download from [nodejs.org](https://nodejs.org)
- **npm** (v6.0.0 or higher) - Comes with Node.js
- **Git** - For version control
- A code editor (VS Code recommended)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd copilot
   ```

2. **Install root dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

5. **Create environment files**
   ```bash
   # Backend .env
   cp backend/.env.example backend/.env
   
   # Frontend .env
   cp frontend/.env.example frontend/.env
   ```

6. **Run in Development Mode**
   ```bash
   # From root directory - runs backend and frontend concurrently
   npm run dev
   ```

   Or run them separately:
   ```bash
   # Terminal 1: Backend (runs on http://localhost:5000)
   cd backend && npm run dev
   
   # Terminal 2: Frontend (runs on http://localhost:3000)
   cd frontend && npm start
   ```

---

## 📁 Project Structure

```
copilot/
├── 📄 README.md                    # Project documentation
├── 📄 package.json                 # Root package configuration
├── 🔧 .gitignore                   # Git ignore rules
│
├── 📦 backend/                     # Express.js backend
│   ├── 📄 package.json             # Backend dependencies
│   ├── 📄 .env                     # Environment variables (local)
│   ├── 📄 .env.example             # Environment variables template
│   ├── 🚀 server.js                # Main server entry point
│   ├── 📁 config/
│   │   ├── 📄 database.js          # SQLite database configuration
│   │   ├── 📄 env.js               # Environment configuration
│   │   └── 📄 middleware.js        # Middleware setup
│   ├── 📁 routes/
│   │   ├── 📄 auth.js              # Authentication routes (login, register)
│   │   ├── 📄 users.js             # User management routes
│   │   └── 📄 todos.js             # Todo CRUD routes
│   ├── 📁 controllers/
│   │   ├── 📄 authController.js    # Authentication logic
│   │   ├── 📄 userController.js    # User logic
│   │   └── 📄 todoController.js    # Todo logic
│   ├── 📁 middleware/
│   │   ├── 📄 auth.js              # JWT verification middleware
│   │   ├── 📄 errorHandler.js      # Error handling middleware
│   │   └── 📄 validation.js        # Input validation middleware
│   ├── 📁 models/
│   │   ├── 📄 User.js              # User model
│   │   └── 📄 Todo.js              # Todo model
│   ├── 📁 database/
│   │   ├── 📄 app.db               # SQLite database file
│   │   └── 📄 init.sql             # Database initialization script
│   └── 📁 utils/
│       ├── 📄 logger.js            # Logging utility
│       └── 📄 jwt.js               # JWT utilities
│
├── 🎨 frontend/                    # React frontend
│   ├── 📄 package.json             # Frontend dependencies
│   ├── 📄 .env                     # Environment variables (local)
│   ├── 📄 .env.example             # Environment variables template
│   ├── 🚀 src/
│   │   ├── 📄 index.js             # Entry point
│   │   ├── 📄 App.js               # Main App component
│   │   ├── 📁 components/
│   │   │   ├── 📄 Login.js         # Login form component
│   │   │   ├── 📄 Register.js      # Registration form component
│   │   │   ├── 📄 Dashboard.js     # Main dashboard component
│   │   │   ├── 📄 TodoList.js      # Todo list component
│   │   │   ├── 📄 TodoItem.js      # Individual todo component
│   │   │   └── 📄 Navbar.js        # Navigation bar component
│   │   ├── 📁 pages/
│   │   │   ├── 📄 Home.js          # Home page
│   │   │   └── 📄 NotFound.js      # 404 page
│   │   ├── 📁 services/
│   │   │   ├── 📄 api.js           # API client setup (axios)
│   │   │   ├── 📄 authService.js   # Auth service
│   │   │   └── 📄 todoService.js   # Todo service
│   │   ├── 📁 hooks/
│   │   │   ├── 📄 useAuth.js       # Auth hook
│   │   │   └── 📄 useTodos.js      # Todo management hook
│   │   ├── 📁 context/
│   │   │   └── 📄 AuthContext.js   # Auth context provider
│   │   ├── 📁 styles/
│   │   │   ├── 📄 App.css          # Global styles
│   │   │   └── 📄 components.css   # Component styles
│   │   └── 📁 utils/
│   │       ├── 📄 tokenStorage.js  # Token storage utilities
│   │       └── 📄 validators.js    # Form validators
│   └── 📁 public/
│       ├── 📄 index.html           # HTML entry point
│       └── 📄 favicon.ico          # App favicon
│
└── 📁 docs/                        # Documentation
    ├── 📄 API.md                   # API documentation
    └── 📄 CONTRIBUTING.md          # Contribution guidelines
```

---

## ✨ Features

### 🔐 Authentication System
- **User Registration**: Create new accounts with email and password
- **User Login**: Secure login with JWT token generation
- **Password Security**: Bcrypt hashing with salt rounds
- **Session Management**: Persistent sessions using JWT tokens
- **Logout**: Token invalidation and cleanup
- **Protected Routes**: Frontend route guards based on authentication state

### 📝 Todo Management
- **Create Todos**: Add new todo items with title and description
- **Read Todos**: Fetch all todos for the logged-in user
- **Update Todos**: Edit todo title, description, and completion status
- **Delete Todos**: Remove completed or unwanted todos
- **Filter & Sort**: View todos by status (completed/incomplete)
- **User-specific Data**: Each user sees only their own todos

### 🎨 Frontend Features
- **Responsive Design**: Mobile-friendly interface
- **Real-time Updates**: Instant UI updates after API calls
- **Form Validation**: Client-side validation before submission
- **Error Handling**: User-friendly error messages
- **Loading States**: Visual feedback during API operations
- **Dark Mode Ready**: CSS variables for theming
- **Accessibility**: Semantic HTML and ARIA labels

---

## 🔌 API Endpoints

### Authentication Endpoints

#### POST /api/auth/register
Register a new user account.

**Request:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePassword123!",
    "name": "John Doe"
  }'
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

#### POST /api/auth/login
Authenticate user and receive JWT token.

**Request:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePassword123!"
  }'
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

#### POST /api/auth/logout
Logout user and invalidate token.

**Request:**
```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### User Endpoints

#### GET /api/users/profile
Get current user's profile information.

**Request:**
```bash
curl -X GET http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Response (200):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "name": "John Doe",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

#### PUT /api/users/profile
Update user profile information.

**Request:**
```bash
curl -X PUT http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com"
  }'
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": 1,
    "email": "jane@example.com",
    "name": "Jane Doe"
  }
}
```

#### DELETE /api/users/{userId}
Delete user account and associated data.

**Request:**
```bash
curl -X DELETE http://localhost:5000/api/users/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Response (200):**
```json
{
  "success": true,
  "message": "User account deleted successfully"
}
```

---

### Todo Endpoints

#### GET /api/todos
Fetch all todos for the authenticated user.

**Request:**
```bash
curl -X GET http://localhost:5000/api/todos \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Response (200):**
```json
{
  "success": true,
  "todos": [
    {
      "id": 1,
      "userId": 1,
      "title": "Buy groceries",
      "description": "Milk, eggs, bread",
      "completed": false,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    },
    {
      "id": 2,
      "userId": 1,
      "title": "Complete project",
      "description": "Finish auth app development",
      "completed": true,
      "createdAt": "2024-01-14T14:20:00Z",
      "updatedAt": "2024-01-15T09:15:00Z"
    }
  ]
}
```

#### GET /api/todos/{todoId}
Fetch a specific todo by ID.

**Request:**
```bash
curl -X GET http://localhost:5000/api/todos/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Response (200):**
```json
{
  "success": true,
  "todo": {
    "id": 1,
    "userId": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### POST /api/todos
Create a new todo item.

**Request:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn React",
    "description": "Complete React tutorial and build a project"
  }'
```

**Response (201):**
```json
{
  "success": true,
  "message": "Todo created successfully",
  "todo": {
    "id": 3,
    "userId": 1,
    "title": "Learn React",
    "description": "Complete React tutorial and build a project",
    "completed": false,
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:00:00Z"
  }
}
```

#### PUT /api/todos/{todoId}
Update an existing todo.

**Request:**
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, eggs, bread, cheese",
    "completed": true
  }'
```

**Response (200):**
```json
{
  "success": true,
  "message": "Todo updated successfully",
  "todo": {
    "id": 1,
    "userId": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread, cheese",
    "completed": true,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T11:30:00Z"
  }
}
```

#### DELETE /api/todos/{todoId}
Delete a specific todo.

**Request:**
```bash
curl -X DELETE http://localhost:5000/api/todos/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Response (200):**
```json
{
  "success": true,
  "message": "Todo deleted successfully"
}
```

---

## 🔧 Environment Variables

### Backend Configuration (.env)

Create a `backend/.env` file with the following variables:

```env
# Server Configuration
NODE_ENV=development
PORT=5000
HOST=localhost

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRY=7d

# Database Configuration
DB_PATH=./database/app.db
DB_RESET=false

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
CORS_CREDENTIALS=true

# Logging
LOG_LEVEL=info

# Password Security
BCRYPT_ROUNDS=10

# API Configuration
API_RATE_LIMIT=100
API_VERSION=v1
```

### Frontend Configuration (.env)

Create a `frontend/.env` file with the following variables:

```env
# API Configuration
REACT_APP_API_BASE_URL=http://localhost:5000/api
REACT_APP_API_TIMEOUT=10000

# Authentication
REACT_APP_TOKEN_KEY=auth_token
REACT_APP_USER_KEY=user_data

# App Configuration
REACT_APP_APP_NAME=Auth App
REACT_APP_ENVIRONMENT=development

# Feature Flags
REACT_APP_ENABLE_ANALYTICS=false
REACT_APP_ENABLE_LOGGING=true
```

### Production Environment Variables

For production deployments, update these values:

**Backend Production:**
```env
NODE_ENV=production
PORT=5000
HOST=0.0.0.0
JWT_SECRET=<use-a-strong-random-key>
CORS_ORIGIN=https://yourdomain.com
LOG_LEVEL=warn
BCRYPT_ROUNDS=12
```

**Frontend Production:**
```env
REACT_APP_API_BASE_URL=https://api.yourdomain.com
REACT_APP_ENVIRONMENT=production
REACT_APP_ENABLE_ANALYTICS=true
```

---

## 📊 Database Schema

### Users Table

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  avatar_url VARCHAR(500),
  bio TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  last_login DATETIME,
  is_active BOOLEAN DEFAULT 1,
  verification_token VARCHAR(255),
  is_verified BOOLEAN DEFAULT 0
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at);
```

### Todos Table

```sql
CREATE TABLE todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT 0,
  priority VARCHAR(20) DEFAULT 'medium',
  due_date DATE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  deleted_at DATETIME,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_todos_user_id ON todos(user_id);
CREATE INDEX idx_todos_completed ON todos(completed);
CREATE INDEX idx_todos_created_at ON todos(created_at);
```

### Sessions Table (Optional)

```sql
CREATE TABLE sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  token VARCHAR(500) NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  user_agent TEXT,
  ip_address VARCHAR(50),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_token ON sessions(token);
```

---

## 🛠️ Development

### Running in Development Mode

**Option 1: Using npm concurrently (Recommended)**
```bash
npm run dev
```

This command runs both backend and frontend simultaneously with auto-reload enabled.

**Option 2: Running separately**
```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm start
```

### Auto-Reload/Hot Reload

- **Backend**: Uses `nodemon` to auto-restart on file changes
- **Frontend**: React development server with Hot Module Replacement (HMR)

Configuration files:
- Backend: `backend/nodemon.json`
- Frontend: Built into Create React App

### Building for Production

**Backend:**
```bash
cd backend
npm run build
npm run start:prod
```

**Frontend:**
```bash
cd frontend
npm run build
```

The build creates an optimized production bundle in `frontend/build/`.

### Deployment

**Option 1: Deploy to Heroku**
```bash
# Backend
cd backend
heroku create auth-app-backend
git push heroku main

# Frontend
cd frontend
npm run build
# Deploy build folder to Vercel/Netlify
```

**Option 2: Deploy to Docker**
```bash
# Build Docker image
docker build -t auth-app .

# Run container
docker run -p 5000:5000 -p 3000:3000 auth-app
```

**Option 3: Manual Server Deployment**
- Push code to server
- Install dependencies
- Set production environment variables
- Run `npm run build` in frontend
- Serve frontend with nginx
- Run backend with PM2 process manager

---

## 💡 Usage Examples

### Example 1: Complete Auth Flow

```bash
# 1. Register a new user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "newuser@example.com", "password": "Pass123!", "name": "New User"}'

# 2. Login
RESPONSE=$(curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "newuser@example.com", "password": "Pass123!"}')

TOKEN=$(echo $RESPONSE | jq -r '.token')

# 3. Get user profile
curl -X GET http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer $TOKEN"

# 4. Logout
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer $TOKEN"
```

### Example 2: Todo Management

```bash
TOKEN="your_jwt_token_here"

# 1. Create multiple todos
curl -X POST http://localhost:5000/api/todos \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "Task 1", "description": "First task"}'

curl -X POST http://localhost:5000/api/todos \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "Task 2", "description": "Second task"}'

# 2. View all todos
curl -X GET http://localhost:5000/api/todos \
  -H "Authorization: Bearer $TOKEN"

# 3. Mark todo as complete
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# 4. Delete completed todo
curl -X DELETE http://localhost:5000/api/todos/1 \
  -H "Authorization: Bearer $TOKEN"
```

### Example 3: Using with Frontend

Frontend automatically handles:
- Token storage in localStorage
- Automatic token inclusion in API headers
- Route protection and redirects
- Error handling and user notifications

```javascript
// Example: Login from React component
const handleLogin = async (email, password) => {
  try {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    if (data.success) {
      localStorage.setItem('auth_token', data.token);
      // Redirect to dashboard
    }
  } catch (error) {
    console.error('Login failed:', error);
  }
};
```

---

## 🐛 Troubleshooting

### Common Issues and Solutions

#### Issue 1: "Cannot find module" errors

**Problem**: Dependencies not installed

**Solution**:
```bash
# Clean install from root
rm -rf node_modules backend/node_modules frontend/node_modules
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

#### Issue 2: Port 5000 already in use

**Problem**: Backend port is occupied by another process

**Solution**:
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or change PORT in backend/.env
echo "PORT=5001" >> backend/.env
```

#### Issue 3: Port 3000 already in use

**Problem**: Frontend port is occupied

**Solution**:
```bash
# Set custom port for React
export PORT=3001
npm start
```

#### Issue 4: JWT token expired errors

**Problem**: Token has expired after 7 days

**Solution**:
```bash
# Login again to get a new token
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password"}'
```

#### Issue 5: Database locked error

**Problem**: SQLite database is locked by another process

**Solution**:
```bash
# Delete the database and reinitialize
rm backend/database/app.db
npm run dev  # This will recreate the database
```

#### Issue 6: CORS errors

**Problem**: Frontend blocked from accessing backend API

**Solution**:
```bash
# Verify CORS_ORIGIN in backend/.env matches frontend URL
CORS_ORIGIN=http://localhost:3000

# Restart backend
cd backend && npm run dev
```

#### Issue 7: "Invalid token" errors after clearing localStorage

**Problem**: Frontend localStorage was cleared but backend session is valid

**Solution**:
```bash
# Login again
# Or use the logout endpoint to clear server-side sessions
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer <old_token>"
```

#### Issue 8: Node version mismatch

**Problem**: Application errors due to Node version

**Solution**:
```bash
# Check current Node version
node --version

# Update Node.js to latest LTS
# Visit https://nodejs.org/

# Or use nvm (Node Version Manager)
nvm install 18.0.0
nvm use 18.0.0
```

#### Issue 9: npm start hangs in frontend

**Problem**: React dev server not starting properly

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules
rm -rf frontend/node_modules package-lock.json

# Reinstall
cd frontend
npm install
npm start
```

#### Issue 10: Cannot login despite correct credentials

**Problem**: Password comparison failing

**Solution**:
```bash
# Verify user exists
curl -X GET http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer <any_token>"

# Check backend logs for errors
cd backend
npm run dev  # Watch for error messages

# Reset password by creating new user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "NewPass123!", "name": "Test"}'
```

---

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [JWT Introduction](https://jwt.io/introduction)
- [SQLite Documentation](https://www.sqlite.org/docs.html)
- [Bcrypt Documentation](https://github.com/kelektiv/node.bcrypt.js)
- [Axios Documentation](https://axios-http.com/)

---

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review troubleshooting section above

---

**Last Updated**: January 2024
**Version**: 1.0.0
**Maintainer**: Development Team

