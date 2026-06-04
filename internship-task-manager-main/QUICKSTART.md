# 🚀 Quick Start Guide

Get the Task Manager application up and running in minutes!

## Prerequisites
- Node.js v16+ and npm
- MongoDB (Atlas or local)
- PostgreSQL (optional, for local development)
- Git

## 🏃 Quick Start (5 minutes)

### 1. Backend Setup
```bash
cd backend
npm install
npm run dev
```
✅ Backend runs on `http://localhost:5001`

### 2. Frontend Setup (in another terminal)
```bash
cd frontend
npm install
npm run dev
```
✅ Frontend runs on `http://localhost:3000`

## 📝 Key Features

| Feature | Status |
|---------|--------|
| User Registration & Login | ✅ Ready |
| Create/Edit/Delete Tasks | ✅ Ready |
| Task Categories & Priority | ✅ Ready |
| Due Dates | ✅ Ready |
| Task Statistics | ✅ Ready |
| Responsive Design | ✅ Ready |
| Error Handling | ✅ Ready |
| Loading States | ✅ Ready |

## 🔐 Default Test Credentials

You can test the application with any new account you create. The password must contain:
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

Example password: `Test@123`

## 📁 Project Structure

```
├── backend/          → Node.js Express API
├── frontend/         → React Vite Application
├── docker-compose.yml → Docker deployment
└── README.md         → Full documentation
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get profile
- `PUT /api/auth/profile` - Update profile

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/tasks/stats` - Get statistics
- `GET /api/tasks/overdue` - Get overdue tasks

## 🐛 Troubleshooting

**Backend won't start?**
- Check if port 5001 is free
- Verify MongoDB URI in `.env`

**Frontend won't connect?**
- Verify API URL in `.env.local` is correct
- Check if backend is running
- Clear browser cache

**Database errors?**
- For PostgreSQL: Ensure user/password are correct
- For MongoDB: Check connection string and IP whitelist

## 📚 Full Documentation

See [README.md](./README.md) for comprehensive documentation including:
- Complete API reference
- Environment variables
- Docker deployment
- Development workflow
- Security features

## 🎯 Next Steps

1. Create a test account
2. Add a few tasks
3. Explore filters and sorting
4. Try different priorities and categories
5. Check out the statistics dashboard

## 💡 Tips

- Tasks with due dates appear at the top
- High priority tasks are highlighted in red
- Completed tasks show with strikethrough
- Use categories to organize your work

---

**Version**: 1.0.0  
**Last Updated**: January 2025  
**Need Help?** Check the full README.md for detailed guides
