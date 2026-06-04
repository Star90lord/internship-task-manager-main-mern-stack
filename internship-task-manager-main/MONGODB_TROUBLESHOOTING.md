# MongoDB Connection Troubleshooting Guide

## Current Issue
```
querySrv ECONNREFUSED _mongodb._tcp.task-manager-cluster1.tyhxeh3.mongodb.net
```

This DNS error means your computer cannot connect to MongoDB Atlas.

---

## 🔧 Solutions (Choose One)

### **Solution 1: Fix MongoDB Atlas Connection (Recommended)**

#### Step 1: Verify Your IP is Whitelisted
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Login to your account
3. Click on your cluster "task-manager-cluster1"
4. Click "Network Access" in the left menu
5. Check if your IP is in the whitelist
   - If not, click "Add IP Address"
   - Select "Add Current IP Address"
   - Confirm the popup

#### Step 2: Verify Credentials
1. Go to "Database Access" in the left menu
2. Find user "2024287723md_db_user"
3. Note: The password in your `.env` looks incomplete: `6A18A26EE`
4. If you don't remember the password:
   - Click the pencil icon next to the user
   - Click "Edit Password"
   - Set a new password
   - Update your `.env` file with the new password

#### Step 3: Verify Connection String
The format should be:
```
mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority
```

Your current string:
```
mongodb+srv://2024287723md_db_user:6A18A26EE@task-manager-cluster1.tyhxeh3.mongodb.net/?appName=task-manager-cluster1
```

---

### **Solution 2: Use Local MongoDB (Quick Fix for Development)**

If you want to test the app quickly without fixing MongoDB Atlas:

#### Option A: MongoDB Atlas Fallback
The backend now will continue to work even if MongoDB fails to connect. Tasks feature will be limited, but you can still test auth and other features.

#### Option B: Use Local MongoDB
If you have MongoDB installed locally:

1. Update `.env`:
```env
MONGO_URI=mongodb://localhost:27017/taskdb
```

2. Make sure MongoDB is running:
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

3. Start the backend:
```bash
cd backend
npm run dev
```

---

### **Solution 3: Use MongoDB Community (Free Local Database)**

Install MongoDB Community Edition:

**Windows:**
1. Download from: https://www.mongodb.com/try/download/community
2. Run the installer
3. Choose "Install MongoDB as a Service"
4. MongoDB will auto-start

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get install mongodb-server
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

Then update `.env`:
```env
MONGO_URI=mongodb://localhost:27017/taskdb
```

---

## ✅ Test the Connection

### Option 1: Using MongoDB Compass (GUI)
1. Download: https://www.mongodb.com/products/compass
2. Connect with your URI
3. If it connects, your connection is fine

### Option 2: Using Node.js
```javascript
const mongoose = require('mongoose');

mongoose.connect('your-connection-string-here')
  .then(() => console.log('✓ Connected!'))
  .catch(err => console.log('✗ Error:', err.message));
```

### Option 3: Using Command Line
```bash
mongosh "mongodb+srv://username:password@cluster.mongodb.net/database"
```

---

## 🚀 After Fixing

1. Update your `.env` file with the correct credentials
2. Start the backend:
```bash
cd backend
npm run dev
```

3. You should see:
```
✓ MongoDB Connected Successfully
✓ Mongoose connected to MongoDB
✓ Server running successfully
```

---

## 📋 MongoDB Atlas Setup Checklist

- [ ] Account created at mongodb.com
- [ ] Cluster "task-manager-cluster1" is active (not paused)
- [ ] Your IP is whitelisted in "Network Access"
- [ ] Database user "2024287723md_db_user" exists
- [ ] Password for the user is correct and updated in `.env`
- [ ] Connection string is correct in `.env`

---

## 🆘 Still Having Issues?

Try these steps:

1. **Reset your password:**
   - Go to Database Access
   - Click the pencil icon
   - Click "Edit Password"
   - Set a new simple password (e.g., `Test1234!`)
   - Update `.env` with new password

2. **Allow All IPs (Temporary, for testing only):**
   - Go to Network Access
   - Click "Edit" on the access rule
   - Change IP to `0.0.0.0/0` (allows all)
   - Click Save

3. **Check MongoDB cluster status:**
   - Go to Clusters
   - If it says "Paused", click "Resume"
   - Wait for it to be "Active"

---

## 📞 Quick Reference

| Issue | Solution |
|-------|----------|
| IP whitelist error | Add your IP in Network Access |
| Authentication failed | Check username/password in Network Access |
| Cluster paused | Click "Resume" on the cluster |
| Can't connect from localhost | Use local MongoDB instead |
| Password forgotten | Reset it in Database Access |

---

## 🎯 For Now

The backend will start even without MongoDB connected. You can:
- ✅ Test authentication endpoints
- ✅ Test health check
- ✅ Test API structure

But task endpoints will fail until MongoDB is connected.

Once you fix the connection, restart:
```bash
npm run dev
```

---

**Last Updated**: January 2025
