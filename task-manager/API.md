# API Documentation

Complete API reference for the Collaborative Task Manager backend.

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Response Format

### Success Response
```json
{
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "error": "Error message describing what went wrong"
}
```

## Endpoints

### Authentication

#### POST /auth/signup
Create a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

**Response (201):**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Errors:**
- 400: Email already registered, invalid email, password too short
- 500: Server error

---

#### POST /auth/login
Authenticate user and get JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Errors:**
- 401: Invalid email or password
- 429: Too many login attempts (rate limited)
- 500: Server error

---

### Tasks

#### GET /tasks
Get all tasks with pagination and filtering.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `status` (optional): Filter by status (pending, in-progress, completed)
- `priority` (optional): Filter by priority (low, medium, high)

**Example:**
```
GET /tasks?page=1&limit=10&status=pending
```

**Response (200):**
```json
{
  "tasks": [
    {
      "id": "uuid",
      "title": "Task Title",
      "description": "Task description",
      "status": "pending",
      "priority": "high",
      "dueDate": "2025-12-31T00:00:00Z",
      "createdBy": "uuid",
      "assignedTo": "uuid",
      "creator": {
        "id": "uuid",
        "name": "Manager Name",
        "email": "manager@example.com"
      },
      "assignee": {
        "id": "uuid",
        "name": "User Name",
        "email": "user@example.com"
      },
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-01T10:00:00Z"
    }
  ],
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "pages": 5
  }
}
```

**Errors:**
- 401: Unauthorized (no token)
- 403: Forbidden (invalid token)
- 500: Server error

---

#### GET /tasks/:id
Get task details with activity history.

**Parameters:**
- `id` (required): Task UUID

**Response (200):**
```json
{
  "id": "uuid",
  "title": "Task Title",
  "description": "Task description",
  "status": "in-progress",
  "priority": "high",
  "dueDate": "2025-12-31T00:00:00Z",
  "createdBy": "uuid",
  "assignedTo": "uuid",
  "creator": { ... },
  "assignee": { ... },
  "ActivityLogs": [
    {
      "id": "uuid",
      "action": "created",
      "changes": { ... },
      "User": {
        "id": "uuid",
        "name": "User Name"
      },
      "createdAt": "2025-01-01T10:00:00Z"
    }
  ],
  "createdAt": "2025-01-01T10:00:00Z",
  "updatedAt": "2025-01-01T10:00:00Z"
}
```

**Errors:**
- 401: Unauthorized
- 403: Forbidden (insufficient permissions)
- 404: Task not found
- 500: Server error

---

#### POST /tasks
Create a new task (Manager/Admin only).

**Request Body:**
```json
{
  "title": "New Task",
  "description": "Task description",
  "priority": "high",
  "dueDate": "2025-12-31T00:00:00Z",
  "assignedTo": "uuid"
}
```

**Response (201):**
```json
{
  "message": "Task created successfully",
  "task": {
    "id": "uuid",
    "title": "New Task",
    "description": "Task description",
    "status": "pending",
    "priority": "high",
    "dueDate": "2025-12-31T00:00:00Z",
    "createdBy": "uuid",
    "assignedTo": "uuid",
    "createdAt": "2025-01-01T10:00:00Z",
    "updatedAt": "2025-01-01T10:00:00Z"
  }
}
```

**Errors:**
- 400: Validation error (missing required fields)
- 401: Unauthorized
- 403: Forbidden (user role cannot create tasks)
- 500: Server error

---

#### PATCH /tasks/:id
Update task details.

**Parameters:**
- `id` (required): Task UUID

**Request Body:**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "status": "in-progress",
  "priority": "medium",
  "dueDate": "2025-12-31T00:00:00Z",
  "assignedTo": "uuid"
}
```

**Response (200):**
```json
{
  "message": "Task updated successfully",
  "task": {
    "id": "uuid",
    "title": "Updated Title",
    "status": "in-progress",
    ...
  }
}
```

**Permissions:**
- Task creator can update all fields
- Managers can update all fields
- Assigned users can only update status

**Errors:**
- 400: Validation error
- 401: Unauthorized
- 403: Forbidden (insufficient permissions)
- 404: Task not found
- 500: Server error

---

#### DELETE /tasks/:id
Delete a task (Manager/Admin only).

**Parameters:**
- `id` (required): Task UUID

**Response (200):**
```json
{
  "message": "Task deleted successfully"
}
```

**Errors:**
- 401: Unauthorized
- 403: Forbidden (insufficient permissions)
- 404: Task not found
- 500: Server error

---

### Users

#### GET /users/profile
Get current user profile.

**Response (200):**
```json
{
  "id": "uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "createdAt": "2025-01-01T10:00:00Z",
  "updatedAt": "2025-01-01T10:00:00Z"
}
```

**Errors:**
- 401: Unauthorized
- 404: User not found
- 500: Server error

---

#### GET /users
Get all users (Manager/Admin only).

**Response (200):**
```json
[
  {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "createdAt": "2025-01-01T10:00:00Z",
    "updatedAt": "2025-01-01T10:00:00Z"
  },
  {
    "id": "uuid",
    "name": "Jane Manager",
    "email": "jane@example.com",
    "role": "manager",
    "createdAt": "2025-01-01T10:00:00Z",
    "updatedAt": "2025-01-01T10:00:00Z"
  }
]
```

**Errors:**
- 401: Unauthorized
- 403: Forbidden (insufficient permissions)
- 500: Server error

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing or invalid token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 429 | Too Many Requests - Rate limited |
| 500 | Internal Server Error |

---

## Rate Limiting

- **General endpoints**: 100 requests per 15 minutes per IP
- **Auth endpoints**: 5 requests per 15 minutes per IP

Rate limit headers:
```
RateLimit-Limit: 100
RateLimit-Remaining: 95
RateLimit-Reset: 1640000000
```

---

## WebSocket Events

Connect to WebSocket at `ws://localhost:5000`

### Emit Events (Client → Server)
```javascript
socket.emit('task-updated', {
  taskId: 'uuid',
  status: 'in-progress'
});

socket.emit('task-created', {
  title: 'New Task',
  assignedTo: 'uuid'
});
```

### Listen Events (Server → Client)
```javascript
socket.on('task-updated', (data) => {
  console.log('Task updated:', data);
});

socket.on('task-created', (data) => {
  console.log('Task created:', data);
});
```

---

## Error Handling

### Common Error Responses

**Validation Error:**
```json
{
  "errors": [
    {
      "msg": "Valid email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

**Authentication Error:**
```json
{
  "error": "Invalid or expired token"
}
```

**Permission Error:**
```json
{
  "error": "Insufficient permissions"
}
```

---

## Examples

### Complete Task Creation Workflow

1. **Signup**
   ```bash
   curl -X POST http://localhost:5000/api/auth/signup \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Manager",
       "email": "manager@example.com",
       "password": "password123",
       "role": "manager"
     }'
   ```

2. **Login**
   ```bash
   curl -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{
       "email": "manager@example.com",
       "password": "password123"
     }'
   ```

3. **Create Task**
   ```bash
   curl -X POST http://localhost:5000/api/tasks \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer <token>" \
     -d '{
       "title": "Important Task",
       "description": "Complete this task",
       "priority": "high",
       "dueDate": "2025-12-31T00:00:00Z"
     }'
   ```

4. **Get All Tasks**
   ```bash
   curl -X GET "http://localhost:5000/api/tasks?page=1&limit=10" \
     -H "Authorization: Bearer <token>"
   ```

5. **Update Task**
   ```bash
   curl -X PATCH http://localhost:5000/api/tasks/<task-id> \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer <token>" \
     -d '{
       "status": "completed"
     }'
   ```

---

## Pagination

All list endpoints support pagination:

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 100)

**Response includes:**
```json
{
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "pages": 5
  }
}
```

---

## Filtering

Tasks can be filtered by:
- `status`: pending, in-progress, completed
- `priority`: low, medium, high

**Example:**
```
GET /tasks?status=pending&priority=high&page=1&limit=10
```

---

## Best Practices

1. **Always include Authorization header** for protected endpoints
2. **Handle rate limiting** - Implement exponential backoff
3. **Validate input** before sending to API
4. **Use pagination** for large datasets
5. **Cache responses** when appropriate
6. **Handle errors gracefully** with user-friendly messages
7. **Use WebSockets** for real-time updates
8. **Keep tokens secure** - Never expose in client-side code

---

## Support

For API issues or questions, refer to:
- TESTING.md - Testing guide with cURL examples
- README.md - General documentation
- QUICK_START.md - Getting started guide
