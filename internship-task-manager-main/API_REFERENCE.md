# 📖 API Reference Guide

Complete API documentation for the Task Manager application.

## Base URL
```
http://localhost:5001/api
```

## Authentication
All protected endpoints require the `Authorization` header:
```
Authorization: Bearer <jwt_token>
```

---

## Authentication Endpoints

### Register User
Register a new account.

**Endpoint:** `POST /auth/register`  
**Access:** Public

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass@123"
}
```

**Password Requirements:**
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "email": "john@example.com",
      "name": "John Doe"
    }
  }
}
```

---

### Login User
Authenticate and receive JWT token.

**Endpoint:** `POST /auth/login`  
**Access:** Public

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass@123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "email": "john@example.com",
      "name": "John Doe"
    }
  }
}
```

---

### Get User Profile
Retrieve current user's profile information.

**Endpoint:** `GET /auth/profile`  
**Access:** Private (requires authentication)

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Profile fetched successfully",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "email": "john@example.com",
      "name": "John Doe",
      "createdAt": "2024-01-01T12:00:00Z"
    }
  }
}
```

---

### Update User Profile
Update user's name or email.

**Endpoint:** `PUT /auth/profile`  
**Access:** Private (requires authentication)

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "email": "jane@example.com",
      "name": "Jane Doe"
    }
  }
}
```

---

### Change Password
Change user's password.

**Endpoint:** `POST /auth/change-password`  
**Access:** Private (requires authentication)

**Request Body:**
```json
{
  "oldPassword": "OldPass@123",
  "newPassword": "NewPass@456"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Password changed successfully",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "email": "john@example.com",
      "name": "John Doe"
    }
  }
}
```

---

## Task Endpoints

### Create Task
Create a new task.

**Endpoint:** `POST /tasks`  
**Access:** Private (requires authentication)

**Request Body:**
```json
{
  "title": "Complete project report",
  "description": "Prepare comprehensive Q4 project report",
  "priority": "high",
  "category": "work",
  "dueDate": "2024-12-31",
  "estimatedMinutes": 120,
  "energyLevel": "high",
  "tags": ["report", "urgent"]
}
```

**Field Details:**
| Field | Type | Required | Options |
|-------|------|----------|---------|
| title | string | Yes | 3-200 chars |
| description | string | No | Max 2000 chars |
| priority | string | No | low, medium, high |
| category | string | No | study, work, personal, health, finance, errand, other |
| dueDate | date | No | ISO 8601 format, must be future date |
| estimatedMinutes | number | No | 15-720 |
| energyLevel | string | No | low, medium, high |
| tags | array | No | Array of strings |

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "title": "Complete project report",
    "description": "Prepare comprehensive Q4 project report",
    "priority": "high",
    "category": "work",
    "status": "pending",
    "dueDate": "2024-12-31T00:00:00Z",
    "estimatedMinutes": 120,
    "energyLevel": "high",
    "tags": ["report", "urgent"],
    "createdAt": "2024-01-01T12:00:00Z",
    "updatedAt": "2024-01-01T12:00:00Z"
  }
}
```

---

### Get All Tasks
Retrieve all tasks with optional filters and pagination.

**Endpoint:** `GET /tasks`  
**Access:** Private (requires authentication)

**Query Parameters:**
```
GET /tasks?page=1&limit=10&status=pending&priority=high&category=work&search=report
```

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page (max 100) |
| status | string | - | pending, in_progress, completed, cancelled |
| priority | string | - | low, medium, high |
| category | string | - | Task category |
| search | string | - | Search in title/description |
| tags | string | - | Filter by tags |

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Tasks fetched successfully",
  "data": {
    "tasks": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "title": "Complete project report",
        "status": "pending",
        "priority": "high",
        "category": "work",
        "dueDate": "2024-12-31T00:00:00Z",
        "createdAt": "2024-01-01T12:00:00Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 1,
      "totalItems": 1,
      "limit": 10
    }
  }
}
```

---

### Get Task by ID
Retrieve a specific task.

**Endpoint:** `GET /tasks/:taskId`  
**Access:** Private (requires authentication)

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Task fetched successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Complete project report",
    "description": "Prepare comprehensive Q4 project report",
    "priority": "high",
    "category": "work",
    "status": "pending",
    "dueDate": "2024-12-31T00:00:00Z",
    "estimatedMinutes": 120,
    "tags": ["report", "urgent"],
    "createdAt": "2024-01-01T12:00:00Z"
  }
}
```

---

### Update Task
Update an existing task.

**Endpoint:** `PUT /tasks/:taskId` or `PATCH /tasks/:taskId`  
**Access:** Private (requires authentication)

**Request Body:**
```json
{
  "status": "in_progress",
  "priority": "medium",
  "description": "Updated description"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Complete project report",
    "status": "in_progress",
    "priority": "medium",
    "updatedAt": "2024-01-01T13:00:00Z"
  }
}
```

---

### Delete Task
Delete a task.

**Endpoint:** `DELETE /tasks/:taskId`  
**Access:** Private (requires authentication)

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": {
    "deletedId": "507f1f77bcf86cd799439012"
  }
}
```

---

### Get Task Statistics
Get task statistics and analytics.

**Endpoint:** `GET /tasks/stats`  
**Access:** Private (requires authentication)

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Statistics fetched successfully",
  "data": {
    "totalTasks": 15,
    "completedTasks": 5,
    "pendingTasks": 8,
    "inProgressTasks": 2,
    "cancelledTasks": 0,
    "highPriorityTasks": 3,
    "byCategory": {
      "work": 8,
      "study": 4,
      "personal": 3
    },
    "completionPercentage": 33.33
  }
}
```

---

### Get Overdue Tasks
Get all overdue tasks.

**Endpoint:** `GET /tasks/overdue`  
**Access:** Private (requires authentication)

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Overdue tasks fetched successfully",
  "data": {
    "overdueTasks": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "title": "Late project report",
        "priority": "high",
        "dueDate": "2023-12-25T00:00:00Z",
        "daysOverdue": 7
      }
    ],
    "count": 1
  }
}
```

---

### Get Focus Plan
Generate a smart focus plan based on available time and energy.

**Endpoint:** `GET /tasks/focus-plan`  
**Access:** Private (requires authentication)

**Query Parameters:**
```
GET /tasks/focus-plan?availableMinutes=120&energyLevel=high&category=work
```

| Parameter | Type | Default | Range |
|-----------|------|---------|-------|
| availableMinutes | number | 120 | 15-480 |
| energyLevel | string | medium | low, medium, high |
| category | string | - | Optional category filter |

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Focus plan generated successfully",
  "data": {
    "focusPlan": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "title": "Complete project report",
        "priority": "high",
        "estimatedMinutes": 45,
        "energyLevel": "high",
        "recommendedPosition": 1
      },
      {
        "_id": "507f1f77bcf86cd799439013",
        "title": "Review code",
        "priority": "medium",
        "estimatedMinutes": 60,
        "energyLevel": "high",
        "recommendedPosition": 2
      }
    ],
    "totalMinutesNeeded": 105,
    "availableMinutes": 120,
    "timeRemaining": 15
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Valid email is required"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "statusCode": 401,
  "message": "Invalid or expired token"
}
```

### 404 Not Found
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Task not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "statusCode": 500,
  "message": "Internal Server Error",
  "errors": []
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Auth required/failed |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal error |

---

## Rate Limiting
- No rate limiting configured (can be added)
- Recommended: 100 requests per minute per user

---

## Webhooks
Webhooks are available for task events (optional feature).

---

**API Version**: 1.0.0  
**Last Updated**: January 2025
