# 📋 Task Manager - MERN Stack Application

A full-stack task management application built with **MERN** (MongoDB, Express, React, Node.js) stack, featuring user authentication, task CRUD operations, categorization, priority levels, and due dates.

---

## 🚀 Features

### Authentication & Security
- User registration and login with JWT authentication
- Secure password hashing with bcryptjs
- Protected routes and endpoints
- Token-based access control
- CORS protection with helmet security headers

### Task Management
- ✅ Create, Read, Update, Delete (CRUD) tasks
- 📅 Due date assignment
- 🏷️ Task categories (Work, Study, Personal, Health, Finance, Errand, Other)
- ⭐ Priority levels (Low, Medium, High)
- 📝 Task descriptions
- ✨ Real-time task status updates
- 🔍 Task filtering and sorting

### User Interface
- Clean, responsive design
- Modern gradient-based styling
- Real-time error and success notifications
- Loading states for better UX
- Task statistics dashboard
- Mobile-friendly layout

---

## 📦 Tech Stack

### Frontend
- **React 19** - UI library
- **React Router v7** - Client-side routing
- **Vite** - Fast build tool and dev server
- **Axios** - HTTP client for API calls
- **Modern CSS3** - Styling and animations

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **PostgreSQL** - SQL database (User management)
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Helmet** - Security middleware
- **CORS** - Cross-origin requests
- **Morgan** - HTTP request logging

### Deployment
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn** (v7 or higher)
- **MongoDB** (Atlas or local instance)
- **PostgreSQL** (v12 or higher) - Optional for local PostgreSQL
- **Docker** and **Docker Compose** (for containerized deployment)

---

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd internship-task-manager-main
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

#### Configure Environment Variables

Create a `.env` file in `backend/src/` with the following variables:

```env
# Application Configuration
NODE_ENV=development
PORT=5001

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-at-least-32-chars
JWT_EXPIRY=7d

# MongoDB Configuration
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskdb

# PostgreSQL Configuration (for user management)
PG_HOST=localhost
PG_PORT=5432
PG_USER=postgres
PG_PASSWORD=your_password
PG_DATABASE=taskdb

# CORS Configuration
CLIENT_URL=http://localhost:3000

# Logging
LOG_LEVEL=debug
```

**Note:** Replace placeholder values with your actual credentials.

#### Start Backend Server

```bash
# Development mode (with hot reload)
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5001`

### 3. Frontend Setup

Navigate to the frontend directory and install dependencies:

```bash
cd frontend
npm install
```

#### Configure Environment Variables

Create a `.env.local` file in the `frontend/` directory:

```env
VITE_API_URL=http://localhost:5001/api
```

#### Start Frontend Development Server

```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another available port)

---

## 🐳 Docker Deployment

### Run with Docker Compose

From the project root directory:

```bash
docker-compose up --build
```

This will start:
- Frontend (React) on port 3000
- Backend (Node.js) on port 5001
- MongoDB (if configured in docker-compose.yml)

#### Stop Containers

```bash
docker-compose down
```

#### View Logs

```bash
docker-compose logs -f
```

---

## 📖 API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 201 Created
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "jwt-token",
    "user": {
      "id": "user-id",
      "email": "john@example.com",
      "name": "John Doe"
    }
  }
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 200 OK
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "jwt-token",
    "user": {
      "id": "user-id",
      "email": "john@example.com",
      "name": "John Doe"
    }
  }
}
```

#### Get User Profile
```
GET /api/auth/profile
Authorization: Bearer <jwt-token>

Response: 200 OK
{
  "success": true,
  "message": "Profile fetched successfully",
  "data": { ... user data ... }
}
```

### Task Endpoints

#### Create Task
```
POST /api/tasks
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "title": "Complete project report",
  "description": "Finish the Q4 project report",
  "priority": "high",
  "category": "work",
  "dueDate": "2024-12-31",
  "estimatedMinutes": 120,
  "energyLevel": "high",
  "tags": ["report", "urgent"]
}

Response: 201 Created
```

#### Get All Tasks
```
GET /api/tasks?page=1&limit=10&status=pending&priority=high
Authorization: Bearer <jwt-token>

Response: 200 OK
{
  "success": true,
  "message": "Tasks fetched successfully",
  "data": { ... paginated tasks ... }
}
```

#### Get Single Task
```
GET /api/tasks/:taskId
Authorization: Bearer <jwt-token>

Response: 200 OK
```

#### Update Task
```
PUT /api/tasks/:taskId
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "status": "completed",
  "priority": "medium"
}

Response: 200 OK
```

#### Delete Task
```
DELETE /api/tasks/:taskId
Authorization: Bearer <jwt-token>

Response: 200 OK
```

#### Get Focus Plan
```
GET /api/tasks/focus-plan?availableMinutes=120&energyLevel=high
Authorization: Bearer <jwt-token>

Response: 200 OK
{
  "success": true,
  "message": "Focus plan generated successfully",
  "data": { ... recommended tasks ... }
}
```

---

## 🎯 Usage Guide

### Creating Your First Task

1. **Register/Login**: Start by creating an account or logging in
2. **Access Tasks Page**: Navigate to the tasks dashboard
3. **Fill Task Form**:
   - Enter task title (required)
   - Add optional description
   - Set due date
   - Choose priority level
   - Select category
4. **Click Add Task**: Your task will appear in the list

### Managing Tasks

- **Mark Complete**: Click the checkbox to toggle task completion
- **View Details**: Hover over task to see full details
- **Delete Task**: Click the trash icon to remove a task
- **Filter Tasks**: Use query parameters in the API or UI filters

### Organizing Tasks

- **By Priority**: High/Medium/Low
- **By Category**: Work/Study/Personal/Health/Finance/Errand/Other
- **By Status**: Pending/In Progress/Completed/Cancelled
- **By Due Date**: Sort by upcoming deadlines

---

## 🔐 Security Features

- ✅ Password hashing with bcryptjs (10-round salt)
- ✅ JWT token-based authentication
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ Request validation middleware
- ✅ SQL injection prevention with parameterized queries
- ✅ Protected API endpoints requiring valid JWT
- ✅ HTTP-only cookie options (configurable)

---

## 📁 Project Structure

```
internship-task-manager-main/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── task.controller.js
│   │   ├── models/
│   │   │   ├── user.model.js
│   │   │   └── task.model.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── task.routes.js
│   │   │   └── index.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   ├── error.middleware.js
│   │   │   └── validation.middleware.js
│   │   ├── services/
│   │   │   ├── auth.service.js
│   │   │   ├── task.service.js
│   │   │   ├── reminder.service.js
│   │   │   └── webhook.service.js
│   │   ├── config/
│   │   │   ├── mongo.js
│   │   │   └── postgres.js
│   │   ├── utils/
│   │   │   ├── ApiError.js
│   │   │   └── generateToken.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── Tasks.jsx
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── auth/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── auth.css
│   │   │   └── tasks.css
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.local
│   ├── package.json
│   ├── vite.config.js
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## 🚀 Development Workflow

### Backend Development

1. Make changes to backend code
2. Nodemon will automatically reload the server
3. Test endpoints using Postman or curl
4. Check logs for any errors

### Frontend Development

1. Make changes to React components
2. Vite will hot-reload the page
3. Check browser console for errors
4. Use React DevTools for debugging

### Database Management

**MongoDB**:
- Connect using MongoDB Compass or Atlas UI
- View collections and documents
- Perform CRUD operations

**PostgreSQL**:
- Connect using pgAdmin or DBeaver
- Verify user table structure
- Monitor query performance

---

## 🧪 Testing

### Manual Testing

1. **Authentication Flow**:
   ```bash
   # Register
   curl -X POST http://localhost:5001/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"name":"Test User","email":"test@example.com","password":"pass123"}'

   # Login
   curl -X POST http://localhost:5001/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"pass123"}'
   ```

2. **Task Operations**:
   ```bash
   # Create task
   curl -X POST http://localhost:5001/api/tasks \
     -H "Authorization: Bearer <token>" \
     -H "Content-Type: application/json" \
     -d '{"title":"Test Task","priority":"high"}'

   # Get tasks
   curl http://localhost:5001/api/tasks \
     -H "Authorization: Bearer <token>"
   ```

### Health Check

```bash
curl http://localhost:5001/health
```

Expected response:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Server is healthy",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

---

## 🐛 Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Find process using port 5001
lsof -i :5001

# Kill process
kill -9 <PID>
```

**MongoDB Connection Error**
- Verify MongoDB URI in .env file
- Check network access (IP whitelist in MongoDB Atlas)
- Ensure MongoDB server is running

**Frontend Cannot Connect to Backend**
- Check CORS configuration
- Verify API URL in .env.local
- Check if backend server is running
- Check browser console for CORS errors

**Database Migration Issues**
- Delete and recreate database
- Run initialization scripts
- Check PostgreSQL user permissions

---

## 📚 Resources

- [MongoDB Documentation](https://docs.mongodb.com)
- [Express.js Guide](https://expressjs.com)
- [React Documentation](https://react.dev)
- [JWT Explanation](https://jwt.io/introduction)
- [Docker Documentation](https://docs.docker.com)

---

## 📝 Environment Variables Reference

### Backend (.env)

| Variable | Description | Default |
|----------|-------------|---------|
| NODE_ENV | Environment mode | development |
| PORT | Backend server port | 5001 |
| JWT_SECRET | Secret key for JWT signing | Required |
| JWT_EXPIRY | JWT token expiry time | 7d |
| MONGO_URI | MongoDB connection string | Required |
| PG_HOST | PostgreSQL host | localhost |
| PG_PORT | PostgreSQL port | 5432 |
| PG_USER | PostgreSQL user | postgres |
| PG_PASSWORD | PostgreSQL password | Required |
| PG_DATABASE | PostgreSQL database name | taskdb |
| CLIENT_URL | Frontend URL for CORS | http://localhost:3000 |

### Frontend (.env.local)

| Variable | Description | Default |
|----------|-------------|---------|
| VITE_API_URL | Backend API base URL | http://localhost:5001/api |

---

## 🤝 Contributing

To contribute to this project:

1. Create a new branch for your feature
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Author

Created as an internship task project.

---

## 📞 Support

For issues, questions, or suggestions, please open an issue in the repository.

---

**Last Updated**: January 2025  
**Version**: 1.0.0
