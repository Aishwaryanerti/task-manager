# Testing Guide

This guide covers testing the Collaborative Task Manager application.

## Manual Testing

### Authentication Testing

#### Signup
1. Navigate to `http://localhost:3000/signup`
2. Fill in the form with:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
   - Role: user
3. Click "Sign Up"
4. Should redirect to dashboard

#### Login
1. Navigate to `http://localhost:3000/login`
2. Enter credentials:
   - Email: test@example.com
   - Password: password123
3. Click "Sign In"
4. Should redirect to dashboard

#### Invalid Credentials
1. Try logging in with wrong password
2. Should show error message
3. Try logging in with non-existent email
4. Should show error message

### Task Management Testing

#### Create Task (Manager Only)
1. Login as manager
2. Click "New Task" button
3. Fill in:
   - Title: Test Task
   - Description: This is a test task
   - Priority: High
   - Due Date: 2025-12-31
   - Assign To: Select a user
4. Click "Create Task"
5. Should appear on dashboard

#### View Tasks
1. Dashboard should display:
   - All Tasks count
   - Assigned Tasks count
   - Created Tasks count (if manager)
2. Click filter buttons to view different task lists

#### Update Task Status
1. Click on a task card
2. If assigned to you, click "Start" or "Complete" button
3. Status should update immediately
4. Activity log should record the change

#### Edit Task (Manager Only)
1. Click edit icon on task card
2. Modify task details
3. Click "Save Changes"
4. Changes should be reflected on dashboard

#### Delete Task (Manager Only)
1. Click delete icon on task card
2. Confirm deletion
3. Task should be removed from dashboard

### Dark Mode Testing
1. Click moon/sun icon in navbar
2. Theme should toggle
3. Preference should persist on page reload

### Responsive Design Testing
1. Test on different screen sizes:
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1024px+)
2. Layout should adapt properly

## API Testing with cURL

### Authentication Endpoints

#### Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "user"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Task Endpoints

#### Get All Tasks
```bash
curl -X GET "http://localhost:5000/api/tasks?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Create Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "New Task",
    "description": "Task description",
    "priority": "high",
    "dueDate": "2025-12-31T00:00:00Z",
    "assignedTo": "user-id"
  }'
```

#### Get Task by ID
```bash
curl -X GET http://localhost:5000/api/tasks/task-id \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Update Task
```bash
curl -X PATCH http://localhost:5000/api/tasks/task-id \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "status": "in-progress",
    "priority": "medium"
  }'
```

#### Delete Task
```bash
curl -X DELETE http://localhost:5000/api/tasks/task-id \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### User Endpoints

#### Get Profile
```bash
curl -X GET http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Get All Users
```bash
curl -X GET http://localhost:5000/api/users \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Test Scenarios

### Scenario 1: Manager Creates and Assigns Task
1. Create manager account
2. Create user account
3. Login as manager
4. Create task and assign to user
5. Verify task appears in user's "Assigned" list
6. Login as user
7. Verify task is visible
8. Update task status
9. Verify manager can see status change

### Scenario 2: User Updates Task Status
1. Login as user
2. Find assigned task
3. Click "Start" to change status to "in-progress"
4. Click "Complete" to change status to "completed"
5. Verify status updates immediately
6. Verify activity log records changes

### Scenario 3: Rate Limiting
1. Attempt login 6 times with wrong password
2. Should be rate limited on 6th attempt
3. Wait 15 minutes or restart server
4. Should be able to login again

### Scenario 4: Permission Testing
1. Create two user accounts
2. User A creates a task
3. Login as User B
4. Verify User B cannot edit User A's task
5. Verify User B cannot delete User A's task
6. Create manager account
7. Login as manager
8. Verify manager can edit and delete any task

### Scenario 5: Dark Mode Persistence
1. Enable dark mode
2. Refresh page
3. Dark mode should still be enabled
4. Logout and login
5. Dark mode preference should persist

## Browser DevTools Testing

### Network Tab
1. Monitor API requests
2. Check response times
3. Verify proper headers (Authorization, Content-Type)
4. Check for failed requests

### Console Tab
1. Check for JavaScript errors
2. Verify no console warnings
3. Check for proper error handling

### Application Tab
1. Verify localStorage contains:
   - `token`: JWT token
   - `darkMode`: true/false
2. Check for proper data storage

## Performance Testing

### Load Testing
```bash
# Using Apache Bench
ab -n 1000 -c 10 http://localhost:5000/api/tasks

# Using wrk
wrk -t12 -c400 -d30s http://localhost:5000/api/tasks
```

### Database Query Performance
1. Monitor slow queries in PostgreSQL logs
2. Check query execution times
3. Optimize indexes if needed

## Security Testing

### SQL Injection
1. Try entering SQL in task title: `'; DROP TABLE tasks; --`
2. Should be safely escaped
3. No database error should occur

### XSS Testing
1. Try entering JavaScript in task description: `<script>alert('xss')</script>`
2. Should be safely rendered as text
3. No script should execute

### Authentication Testing
1. Try accessing protected routes without token
2. Should return 401 Unauthorized
3. Try using expired token
4. Should return 403 Forbidden

### CORS Testing
1. Try API request from different origin
2. Should respect CORS configuration
3. Unauthorized origins should be blocked

## Automated Testing (Future Enhancement)

### Unit Tests
```bash
npm test
```

### Integration Tests
```bash
npm run test:integration
```

### E2E Tests with Playwright
```bash
npm run test:e2e
```

## Checklist for Release

- [ ] All manual tests pass
- [ ] No console errors
- [ ] No network errors
- [ ] Dark mode works correctly
- [ ] Responsive design verified
- [ ] Authentication flows work
- [ ] Task CRUD operations work
- [ ] Permissions enforced correctly
- [ ] Rate limiting works
- [ ] Activity logs recorded
- [ ] Performance acceptable
- [ ] Security tests pass
- [ ] Database backups working
- [ ] Error handling proper
- [ ] Documentation complete

## Known Issues and Workarounds

### Issue: CORS errors in development
**Workaround**: Ensure backend is running on port 5000 and frontend on port 3000

### Issue: Token expires during session
**Workaround**: Implement token refresh mechanism (future enhancement)

### Issue: Real-time updates not working
**Workaround**: Ensure WebSocket connection is established in browser DevTools

## Reporting Bugs

When reporting bugs, include:
1. Steps to reproduce
2. Expected behavior
3. Actual behavior
4. Browser and OS information
5. Console errors (if any)
6. Network requests (if applicable)
