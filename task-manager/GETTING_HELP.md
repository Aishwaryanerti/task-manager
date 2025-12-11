# Getting Help - Collaborative Task Manager

This document provides resources and troubleshooting for common issues.

## Documentation Map

### Start Here
- **[INDEX.md](./INDEX.md)** - Navigation guide to all documentation
- **[QUICK_START.md](./QUICK_START.md)** - Get running in 5 minutes

### Setup & Installation
- **[INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md)** - Detailed installation steps
- **[README.md](./README.md)** - Complete project overview

### Using the Application
- **[QUICK_START.md](./QUICK_START.md)** - First steps and features
- **[README.md](./README.md)** - Features and usage guide

### Development & API
- **[API.md](./API.md)** - Complete API reference
- **[TESTING.md](./TESTING.md)** - Testing procedures

### Deployment
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deployment

### Project Info
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Project overview
- **[FEATURES_CHECKLIST.md](./FEATURES_CHECKLIST.md)** - Features list

## Common Issues & Solutions

### Installation Issues

#### "Docker command not found"
**Solution:**
- Install Docker Desktop from https://www.docker.com/products/docker-desktop
- Restart your terminal after installation
- Verify: `docker --version`

#### "Port 3000 already in use"
**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

#### "PostgreSQL connection refused"
**Solution:**
- Ensure PostgreSQL is running
- Check credentials in `.env`
- Verify database exists: `psql -U postgres -l`

#### "npm install fails"
**Solution:**
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Runtime Issues

#### "Backend won't start"
**Check:**
1. Is PostgreSQL running?
2. Are credentials correct in `.env`?
3. Is port 5000 available?
4. Check logs: `npm run dev` output

**Solution:**
```bash
# Verify database
psql -U postgres -d task_manager

# Check port
netstat -ano | findstr :5000

# Restart backend
npm run dev
```

#### "Frontend shows blank page"
**Check:**
1. Is backend running on port 5000?
2. Check browser console (F12)
3. Check `REACT_APP_API_URL` in `.env`

**Solution:**
```bash
# Clear cache
Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)

# Restart frontend
npm start
```

#### "Can't login or create account"
**Check:**
1. Is backend running?
2. Check browser console for errors
3. Check backend logs

**Solution:**
1. Verify backend is running: `http://localhost:5000/api/auth/login`
2. Check network tab in DevTools (F12)
3. Verify email format is valid

#### "Tasks not appearing"
**Check:**
1. Are you logged in?
2. Is backend running?
3. Check browser console

**Solution:**
```bash
# Verify API is working
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### "Dark mode not saving"
**Solution:**
- Check localStorage is enabled
- Clear browser cache
- Try different browser
- Check console for errors

### Docker Issues

#### "Docker daemon not running"
**Solution:**
- Start Docker Desktop
- On Linux: `sudo systemctl start docker`
- Verify: `docker ps`

#### "Cannot connect to Docker daemon"
**Solution:**
- Restart Docker Desktop
- On Linux: `sudo systemctl restart docker`
- Check Docker is installed: `docker --version`

#### "Database won't initialize"
**Solution:**
```bash
# Remove volumes and rebuild
docker-compose down -v
docker-compose up --build
```

#### "Services won't start"
**Solution:**
```bash
# View logs
docker-compose logs -f

# Rebuild everything
docker-compose down
docker-compose up --build

# Check individual services
docker-compose logs backend
docker-compose logs frontend
docker-compose logs postgres
```

### API Issues

#### "401 Unauthorized"
**Cause:** Missing or invalid token
**Solution:**
- Login first to get token
- Include token in Authorization header
- Check token hasn't expired

#### "403 Forbidden"
**Cause:** Insufficient permissions
**Solution:**
- Check user role (user vs manager)
- Managers can create/delete tasks
- Users can only update assigned task status

#### "404 Not Found"
**Cause:** Resource doesn't exist
**Solution:**
- Verify task/user ID is correct
- Check resource exists before accessing

#### "429 Too Many Requests"
**Cause:** Rate limited
**Solution:**
- Wait 15 minutes
- Reduce request frequency
- Check rate limit headers

### Database Issues

#### "Database already exists"
**Solution:**
```bash
psql -U postgres
DROP DATABASE task_manager;
CREATE DATABASE task_manager;
\q
```

#### "Wrong password"
**Solution:**
```bash
# macOS/Linux
sudo -u postgres psql
ALTER USER postgres WITH PASSWORD 'new_password';
\q

# Windows - Use pgAdmin or:
psql -U postgres
ALTER USER postgres WITH PASSWORD 'new_password';
\q
```

#### "Port 5432 already in use"
**Solution:**
```bash
# Windows
netstat -ano | findstr :5432
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5432
kill -9 <PID>
```

## Debugging Tips

### Browser Console (F12)
1. Open DevTools: F12 or Cmd+Option+I
2. Go to Console tab
3. Look for error messages
4. Check Network tab for API calls

### Backend Logs
1. Watch terminal where `npm run dev` runs
2. Look for error messages
3. Check database connection logs
4. Monitor API request logs

### Docker Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

### Database Logs
```bash
# Connect to database
psql -U postgres -d task_manager

# Check tables
\dt

# Check data
SELECT * FROM users;
SELECT * FROM tasks;
SELECT * FROM activity_logs;
```

## Testing Checklist

Before reporting issues, verify:

- [ ] Backend is running (`http://localhost:5000`)
- [ ] Frontend is running (`http://localhost:3000`)
- [ ] PostgreSQL is running
- [ ] Database exists
- [ ] Can create account
- [ ] Can login
- [ ] Can see dashboard
- [ ] Can create task (as manager)
- [ ] Can update task status
- [ ] Browser console has no errors
- [ ] Network tab shows successful API calls

## Performance Issues

### Slow API Responses
**Check:**
1. Is database running?
2. Are there many tasks in database?
3. Check backend logs for slow queries

**Solution:**
- Restart backend
- Clear old test data
- Check database indexes

### Slow Frontend
**Check:**
1. Browser performance (DevTools)
2. Network tab for slow requests
3. Console for JavaScript errors

**Solution:**
- Clear browser cache
- Restart frontend
- Try different browser

## Security Issues

### Exposed Credentials
**Do NOT:**
- Commit `.env` files to git
- Share JWT tokens
- Expose database passwords

**Do:**
- Use `.env.example` template
- Keep `.env` in `.gitignore`
- Rotate secrets regularly

### Suspicious Activity
**Check:**
- Activity logs for unauthorized changes
- Login attempts in logs
- Rate limiting is working

## Getting More Help

### Check Documentation
1. [INDEX.md](./INDEX.md) - Find relevant docs
2. [README.md](./README.md) - Full documentation
3. [API.md](./API.md) - API reference
4. [TESTING.md](./TESTING.md) - Testing guide

### Reproduce Issue
1. Note exact steps to reproduce
2. Check what error message appears
3. Check browser console
4. Check backend logs
5. Check database state

### Collect Information
When asking for help, provide:
1. Operating system
2. Node.js version
3. PostgreSQL version
4. Error message (exact text)
5. Steps to reproduce
6. Screenshots (if applicable)
7. Relevant logs

## Useful Commands

### Backend
```bash
# Start development
npm run dev

# View logs
npm run logs

# Install dependencies
npm install

# Check Node version
node --version

# Check npm version
npm --version
```

### Frontend
```bash
# Start development
npm start

# Build for production
npm run build

# Run tests
npm test

# Check Node version
node --version
```

### Docker
```bash
# Start services
docker-compose up --build

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Remove volumes
docker-compose down -v

# Rebuild images
docker-compose build --no-cache
```

### PostgreSQL
```bash
# Connect to database
psql -U postgres -d task_manager

# List databases
\l

# List tables
\dt

# Describe table
\d users

# Exit
\q

# Backup database
pg_dump task_manager > backup.sql

# Restore database
psql task_manager < backup.sql
```

## FAQ

**Q: How do I reset the database?**
A: `docker-compose down -v && docker-compose up --build`

**Q: How do I change the JWT secret?**
A: Edit `backend/.env` and set `JWT_SECRET=your_new_secret`

**Q: How do I add more users?**
A: Use the signup page in the frontend

**Q: Can I run frontend and backend on different ports?**
A: Yes, edit `.env` files and docker-compose.yml

**Q: How do I backup my data?**
A: Use `pg_dump task_manager > backup.sql`

**Q: How do I deploy to production?**
A: See [DEPLOYMENT.md](./DEPLOYMENT.md)

**Q: Can I use MySQL instead of PostgreSQL?**
A: Yes, but you'll need to modify Sequelize configuration

**Q: How do I enable HTTPS?**
A: See [DEPLOYMENT.md](./DEPLOYMENT.md) for SSL setup

**Q: How do I add email notifications?**
A: Extend the backend with nodemailer or similar

**Q: How do I scale the application?**
A: See scaling section in [DEPLOYMENT.md](./DEPLOYMENT.md)

## Contact & Support

### Documentation
- All documentation is in this project
- Check [INDEX.md](./INDEX.md) for navigation
- Search for keywords in relevant files

### Community
- Check GitHub issues
- Review similar projects
- Ask on Stack Overflow

### Professional Support
- Hire a developer
- Use consulting services
- Join development communities

## Resources

### Learning
- [Node.js Documentation](https://nodejs.org/docs/)
- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

### Tools
- [Postman](https://www.postman.com/) - API testing
- [pgAdmin](https://www.pgadmin.org/) - Database management
- [VS Code](https://code.visualstudio.com/) - Code editor
- [Docker Desktop](https://www.docker.com/products/docker-desktop) - Containerization

### Communities
- Stack Overflow
- GitHub Discussions
- Reddit (r/webdev, r/node, r/reactjs)
- Dev.to
- Hashnode

## Feedback

Found an issue or have suggestions?
1. Document the issue clearly
2. Include steps to reproduce
3. Provide error messages
4. Share relevant logs
5. Suggest improvements

---

**Help Guide Version:** 1.0
**Last Updated:** December 2025
**Status:** Complete
