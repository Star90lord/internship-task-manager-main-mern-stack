# 🚀 Quick Setup with Local MongoDB

Get the app running in 2 minutes using local MongoDB!

## Step 1: Install MongoDB (Choose your OS)

### Windows
1. Download: https://www.mongodb.com/try/download/community
2. Run the installer (.msi file)
3. Choose "Install MongoDB as a Service"
4. Click "Finish"
5. MongoDB will auto-start

### macOS
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux (Ubuntu/Debian)
```bash
sudo apt-get install mongodb-server
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

---

## Step 2: Update Backend .env

Open `backend/src/.env` and change this line:

**FROM:**
```env
MONGO_URI=mongodb+srv://2024287723md_db_user:6A18A26EE@task-manager-cluster1.tyhxeh3.mongodb.net/?appName=task-manager-cluster1
```

**TO:**
```env
MONGO_URI=mongodb://localhost:27017/taskdb
```

---

## Step 3: Verify MongoDB is Running

### Windows
- MongoDB runs automatically if you installed it as a service
- Open PowerShell and run: `mongosh`
- You should see: `test>`

### macOS/Linux
```bash
mongosh
```

You should see: `test>`

---

## Step 4: Start Backend

```bash
cd backend
npm install  # First time only
npm run dev
```

You should see:
```
✓ MongoDB Connected Successfully
✓ Server running successfully
Base URL: http://localhost:5001
```

---

## Step 5: Start Frontend (New Terminal)

```bash
cd frontend
npm install  # First time only
npm run dev
```

Open: **http://localhost:3000**

---

## ✅ Test the App

1. **Sign Up:** Create a new account
2. **Sign In:** Login with your credentials
3. **Create Task:** Add a test task
4. **Verify:** Task should appear in the list

---

## 🔍 Verify MongoDB Connection

### Check if MongoDB is Connected
```bash
mongosh
```

Once in the MongoDB shell:
```javascript
// List databases
show databases

// Switch to taskdb
use taskdb

// Show collections
show collections

// View tasks
db.tasks.find()

// View users count
db.users.countDocuments()

// Exit
exit
```

---

## 🛑 Stop MongoDB

### Windows
MongoDB runs as a service - to stop it:
```bash
net stop MongoDB
```

To start it again:
```bash
net start MongoDB
```

### macOS
```bash
brew services stop mongodb-community
```

### Linux
```bash
sudo systemctl stop mongodb
```

---

## 📊 MongoDB GUI (Optional)

Download MongoDB Compass for a visual database browser:
https://www.mongodb.com/products/compass

Connect with: `mongodb://localhost:27017`

---

## 🐛 Troubleshooting

**MongoDB won't start?**
```bash
# Try running mongod directly
mongod

# If port 27017 is in use:
mongod --port 27018
# Then update MONGO_URI: mongodb://localhost:27018/taskdb
```

**"Connection refused"?**
- Make sure MongoDB is running (see Step 3)
- Check if port 27017 is available

**"Database not found"?**
- That's normal! MongoDB creates it automatically on first use

---

## ⚡ Production Setup (Later)

When you're ready to go live, switch back to MongoDB Atlas:
1. Go to https://www.mongodb.com/cloud/atlas
2. Create/verify your account
3. Fix your connection string in `.env`
4. Update `MONGO_URI` to your Atlas connection string

---

## 🎯 You're Ready!

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev

# Open browser
http://localhost:3000
```

Enjoy! 🎉
