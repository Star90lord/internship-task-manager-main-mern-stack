# 🛠️ Development Guide

Best practices and tips for developing the Task Manager application.

## Table of Contents
1. [Project Structure](#project-structure)
2. [Development Workflow](#development-workflow)
3. [Backend Development](#backend-development)
4. [Frontend Development](#frontend-development)
5. [Database Management](#database-management)
6. [Debugging](#debugging)
7. [Testing](#testing)
8. [Performance Tips](#performance-tips)
9. [Common Issues](#common-issues)

---

## Project Structure

```
task-manager/
├── backend/
│   ├── src/
│   │   ├── controllers/        # Route handlers
│   │   ├── models/             # Database schemas
│   │   ├── routes/             # API routes
│   │   ├── middleware/         # Express middleware
│   │   ├── services/           # Business logic
│   │   ├── config/             # Database configs
│   │   ├── utils/              # Helper functions
│   │   ├── app.js              # Express app setup
│   │   └── server.js           # Server entry point
│   ├── .env                    # Environment variables
│   └── package.json            # Dependencies
├── frontend/
│   ├── src/
│   │   ├── pages/              # Page components
│   │   ├── components/         # Reusable components
│   │   ├── auth/               # Auth logic
│   │   ├── api/                # API client
│   │   ├── styles/             # CSS files
│   │   ├── App.jsx             # Main app component
│   │   └── main.jsx            # Entry point
│   ├── .env.local              # Frontend env vars
│   └── package.json            # Dependencies
└── README.md                   # Full documentation
```

---

## Development Workflow

### Setting Up Development Environment

1. **Clone Repository**
   ```bash
   git clone <repo-url>
   cd task-manager
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure Environment**
   - Copy `.env.example` to `.env` in backend
   - Create `.env.local` in frontend (if not exists)
   - Update values with your credentials

5. **Start Development**
   ```bash
   # Terminal 1: Backend
   cd backend
   npm run dev

   # Terminal 2: Frontend
   cd frontend
   npm run dev
   ```

### Version Control

**Before committing:**
```bash
# Check linting
npm run lint

# Stage changes
git add .

# Commit with clear message
git commit -m "feat: add task filtering"

# Push to branch
git push origin feature-branch
```

**Commit Message Format:**
```
<type>: <subject>

<body>

<footer>
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`

---

## Backend Development

### Project Structure Explanation

**Controllers** (`controllers/`)
- Handle HTTP requests/responses
- Call services for business logic
- Return formatted JSON responses

Example:
```javascript
const createTask = async (req, res, next) => {
  try {
    const result = await TaskService.createTask(req.user.userId, req.body);
    res.status(201).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};
```

**Services** (`services/`)
- Contain business logic
- Call models for database operations
- Handle data transformation
- Reusable across controllers

Example:
```javascript
static async createTask(userId, taskData) {
  // Validate data
  // Call model
  // Transform response
  return formattedData;
}
```

**Models** (`models/`)
- Define database schemas
- Handle database queries
- Implement validation

Example:
```javascript
static async create(taskData) {
  return await TaskModel.create(taskData);
}
```

**Middleware** (`middleware/`)
- Authentication
- Validation
- Error handling
- Request logging

Example:
```javascript
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({...});
  // Verify token
  next();
};
```

### Adding a New API Endpoint

1. **Create Controller Function**
   ```javascript
   // controllers/task.controller.js
   const getCompletedTasks = async (req, res, next) => {
     try {
       const result = await TaskService.getCompletedTasks(req.user.userId);
       res.status(200).json({
         success: true,
         data: result
       });
     } catch (error) {
       next(error);
     }
   };
   ```

2. **Create Service Method**
   ```javascript
   // services/task.service.js
   static async getCompletedTasks(userId) {
     return await Task.find({
       userId,
       status: 'completed'
     }).sort({ completedAt: -1 });
   }
   ```

3. **Add Route**
   ```javascript
   // routes/task.routes.js
   router.get('/completed', authMiddleware, getCompletedTasks);
   ```

4. **Test Endpoint**
   ```bash
   curl -H "Authorization: Bearer <token>" \
        http://localhost:5001/api/tasks/completed
   ```

### Database Queries

**MongoDB (Tasks)**
```javascript
// Find tasks
const tasks = await Task.find({ userId, status: 'pending' });

// Find one
const task = await Task.findById(taskId);

// Update
await Task.findByIdAndUpdate(taskId, updateData);

// Delete
await Task.findByIdAndDelete(taskId);

// Aggregation
const stats = await Task.aggregate([
  { $match: { userId } },
  { $group: { _id: '$status', count: { $sum: 1 } } }
]);
```

**PostgreSQL (Users)**
```javascript
// Query
const result = await pool.query(
  'SELECT * FROM users WHERE email = $1',
  [email]
);

// Insert
const result = await pool.query(
  'INSERT INTO users (email, password) VALUES ($1, $2)',
  [email, hashedPassword]
);

// Update
const result = await pool.query(
  'UPDATE users SET name = $1 WHERE id = $2',
  [name, userId]
);
```

### Error Handling

**Custom ApiError Class**
```javascript
throw new ApiError(404, 'Task not found');
```

**Async Error Catching**
```javascript
const createTask = async (req, res, next) => {
  try {
    // code
  } catch (error) {
    next(error);  // Pass to error middleware
  }
};
```

---

## Frontend Development

### Project Structure

**Pages** (`pages/`)
- Full page components
- Connected to API
- Handle layout and routing

**Components** (`components/`)
- Reusable UI components
- Props-based configuration
- No side effects

**Auth Context** (`auth/`)
- Global authentication state
- User data management
- Token storage

**API Client** (`api/`)
- Axios instance
- Interceptors
- Base configuration

**Styles** (`styles/`)
- CSS for different sections
- Component-specific styles

### React Patterns Used

**Hooks**
```javascript
// useState for state management
const [tasks, setTasks] = useState([]);

// useEffect for side effects
useEffect(() => {
  loadTasks();
}, []);

// useContext for auth
const { token, user } = useContext(AuthContext);

// useNavigate for routing
const navigate = useNavigate();
```

**Error Handling**
```javascript
const [error, setError] = useState('');

try {
  const res = await api.get('/tasks');
  setTasks(res.data);
} catch (err) {
  setError(err.response?.data?.message || 'Error loading tasks');
}
```

**Loading States**
```javascript
const [loading, setLoading] = useState(false);

useEffect(() => {
  setLoading(true);
  loadTasks().finally(() => setLoading(false));
}, []);

if (loading) return <LoadingSpinner />;
```

### Adding a New Feature

1. **Create Component**
   ```javascript
   // components/TaskFilter.jsx
   export default function TaskFilter({ onFilter }) {
     return (
       <div className="filter">
         {/* Filter UI */}
       </div>
     );
   }
   ```

2. **Update Page**
   ```javascript
   // pages/Tasks.jsx
   const [filter, setFilter] = useState('all');

   const handleFilter = (newFilter) => {
     setFilter(newFilter);
     loadTasks(newFilter);
   };

   return (
     <>
       <TaskFilter onFilter={handleFilter} />
       <TaskList tasks={tasks} />
     </>
   );
   ```

3. **Update API Call**
   ```javascript
   // Update loadTasks to pass filter
   const loadTasks = async (filter) => {
     const res = await api.get(`/tasks?status=${filter}`);
     setTasks(res.data);
   };
   ```

4. **Add Styling**
   ```css
   /* styles/tasks.css */
   .filter {
     display: flex;
     gap: 10px;
     margin-bottom: 20px;
   }
   ```

### Form Handling

**Basic Form**
```javascript
const [formData, setFormData] = useState({
  title: '',
  priority: 'medium'
});

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({
    ...prev,
    [name]: value
  }));
};

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await api.post('/tasks', formData);
    // Success
  } catch (err) {
    // Error handling
  }
};

return (
  <form onSubmit={handleSubmit}>
    <input
      name="title"
      value={formData.title}
      onChange={handleChange}
    />
  </form>
);
```

---

## Database Management

### MongoDB Tasks

**Connect to MongoDB Atlas**
```bash
# Terminal
mongo "mongodb+srv://user:pass@cluster.mongodb.net/taskdb"
```

**Common Queries**
```javascript
// See collections
show collections

// Find all
db.tasks.find()

// Find one
db.tasks.findOne({ _id: ObjectId("...") })

// Count
db.tasks.count()

// Delete
db.tasks.deleteOne({ _id: ObjectId("...") })
```

### PostgreSQL Users

**Connect to PostgreSQL**
```bash
psql -h localhost -U postgres -d taskdb
```

**Common Queries**
```sql
-- Show tables
\dt

-- Show users
SELECT * FROM users;

-- Show specific user
SELECT * FROM users WHERE email = 'user@example.com';

-- Update user
UPDATE users SET name = 'New Name' WHERE id = 1;

-- Delete user
DELETE FROM users WHERE id = 1;
```

### Data Backup

**Backup MongoDB**
```bash
mongodump --uri "mongodb+srv://..." --out backup/
```

**Backup PostgreSQL**
```bash
pg_dump -h localhost -U postgres taskdb > backup.sql
```

---

## Debugging

### Backend Debugging

**Console Logging**
```javascript
console.log('Value:', variable);
console.error('Error:', error);
console.table(arrayOfObjects);
```

**Request Logging**
Morgan middleware logs all requests:
```
GET /api/tasks 200 15.234 ms
```

**Debug NPM Package**
```bash
DEBUG=* npm run dev
```

### Frontend Debugging

**Browser DevTools**
- Open DevTools: `F12` or `Ctrl+Shift+I`
- Console tab: See logs and errors
- Network tab: See API calls
- Elements tab: Inspect HTML

**React DevTools Extension**
- Install: React DevTools Chrome extension
- Inspect component props and state
- Track component re-renders

**Debug API Calls**
```javascript
// In api.js
api.interceptors.response.use(
  response => {
    console.log('API Response:', response);
    return response;
  },
  error => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);
```

---

## Testing

### Manual Testing Checklist

**Authentication**
- [ ] Register with valid data
- [ ] Register with invalid email
- [ ] Register with weak password
- [ ] Login with correct credentials
- [ ] Login with wrong password
- [ ] Logout works
- [ ] Token persists on page refresh

**Tasks**
- [ ] Create task
- [ ] Create task without required field
- [ ] View all tasks
- [ ] Filter tasks by priority
- [ ] Filter tasks by category
- [ ] Update task
- [ ] Mark task complete
- [ ] Delete task
- [ ] Delete with confirmation

**UI/UX**
- [ ] Form errors display correctly
- [ ] Loading states show
- [ ] Success messages appear
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Responsive on desktop

### API Testing with cURL

```bash
# Register
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Test User",
    "email":"test@example.com",
    "password":"Test@12345"
  }'

# Login
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test@12345"}'

# Create Task (replace TOKEN)
curl -X POST http://localhost:5001/api/tasks \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","priority":"high"}'

# Get Tasks
curl -X GET http://localhost:5001/api/tasks \
  -H "Authorization: Bearer TOKEN"
```

---

## Performance Tips

### Backend Optimization

1. **Database Indexing**
   - Already configured in schemas
   - Ensures fast queries

2. **Caching**
   ```javascript
   const cache = {};
   
   const getCachedTasks = (userId) => {
     if (!cache[userId]) {
       cache[userId] = Task.find({ userId });
     }
     return cache[userId];
   };
   ```

3. **Pagination**
   - Implemented in API
   - Reduces data transfer

4. **Query Optimization**
   ```javascript
   // Use select to get only needed fields
   Task.find().select('title priority').limit(10);
   ```

### Frontend Optimization

1. **Code Splitting**
   - React Router handles this automatically

2. **Lazy Loading**
   ```javascript
   const Tasks = lazy(() => import('./pages/Tasks'));
   ```

3. **Memoization**
   ```javascript
   const TaskItem = memo(({ task }) => (
     <div>{task.title}</div>
   ));
   ```

4. **Debouncing Search**
   ```javascript
   const debounce = (func, delay) => {
     let timeout;
     return (...args) => {
       clearTimeout(timeout);
       timeout = setTimeout(() => func(...args), delay);
     };
   };
   ```

---

## Common Issues

### Backend Issues

**Port Already in Use**
```bash
# Find process using port
lsof -i :5001

# Kill process
kill -9 <PID>
```

**MongoDB Connection Error**
- Check connection string
- Verify IP whitelist in MongoDB Atlas
- Ensure cluster is active

**CORS Error**
- Check `CLIENT_URL` in .env
- Ensure it matches frontend URL
- Check CORS middleware in app.js

### Frontend Issues

**API 404 Errors**
- Verify backend is running
- Check API URL in .env.local
- Check network tab in DevTools

**Blank Page**
- Check console for errors
- Verify dependencies installed
- Clear node_modules and reinstall

**Styles Not Loading**
- Check CSS file imports
- Verify file paths
- Check browser cache

**Authentication Issues**
- Check token in localStorage
- Verify JWT secret matches backend
- Check token expiration

---

## Useful Commands

```bash
# Backend
npm run dev          # Start dev server
npm start            # Start production
npm run lint         # Run linter

# Frontend
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run linter

# Docker
docker-compose up --build     # Build and run
docker-compose down          # Stop containers
docker-compose logs -f       # View logs
```

---

## Resources

- [Express.js Docs](https://expressjs.com)
- [React Docs](https://react.dev)
- [MongoDB Docs](https://docs.mongodb.com)
- [PostgreSQL Docs](https://www.postgresql.org/docs)
- [MDN Web Docs](https://developer.mozilla.org)

---

**Last Updated**: January 2025  
**Version**: 1.0.0
