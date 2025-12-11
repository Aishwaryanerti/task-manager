# Deployment Guide

This guide covers deploying the Collaborative Task Manager to production environments.

## Local Development with Docker

### Prerequisites
- Docker and Docker Compose installed

### Quick Start
```bash
docker-compose up --build
```

This will:
- Start PostgreSQL database
- Build and start the backend API (port 5000)
- Build and start the frontend (port 3000)

Access the application at `http://localhost:3000`

## Manual Deployment

### Backend Deployment (Heroku)

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku app**
   ```bash
   cd backend
   heroku create your-app-name
   ```

4. **Add PostgreSQL addon**
   ```bash
   heroku addons:create heroku-postgresql:hobby-dev
   ```

5. **Set environment variables**
   ```bash
   heroku config:set JWT_SECRET=your_production_secret
   heroku config:set NODE_ENV=production
   ```

6. **Deploy**
   ```bash
   git push heroku main
   ```

### Frontend Deployment (Vercel/Netlify)

#### Vercel
1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd frontend
   vercel
   ```

3. **Set environment variables in Vercel dashboard**
   ```
   REACT_APP_API_URL=https://your-backend-url/api
   ```

#### Netlify
1. **Build the frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop the `build` folder to Netlify
   - Or connect your GitHub repository

3. **Set environment variables**
   - In Netlify dashboard: Site settings → Build & deploy → Environment
   - Add `REACT_APP_API_URL=https://your-backend-url/api`

## AWS Deployment

### Backend (EC2)

1. **Launch EC2 instance** (Ubuntu 20.04)

2. **SSH into instance**
   ```bash
   ssh -i your-key.pem ubuntu@your-instance-ip
   ```

3. **Install Node.js and PostgreSQL**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs postgresql postgresql-contrib
   ```

4. **Clone repository**
   ```bash
   git clone your-repo-url
   cd task-manager/backend
   ```

5. **Install dependencies**
   ```bash
   npm install
   ```

6. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with production values
   ```

7. **Use PM2 for process management**
   ```bash
   npm install -g pm2
   pm2 start server.js --name "task-manager"
   pm2 startup
   pm2 save
   ```

8. **Setup Nginx reverse proxy**
   ```bash
   sudo apt-get install nginx
   ```

   Create `/etc/nginx/sites-available/task-manager`:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   Enable the site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/task-manager /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

9. **Setup SSL with Let's Encrypt**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

### Frontend (S3 + CloudFront)

1. **Build the frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Create S3 bucket**
   ```bash
   aws s3 mb s3://your-bucket-name
   ```

3. **Upload build files**
   ```bash
   aws s3 sync build/ s3://your-bucket-name --delete
   ```

4. **Create CloudFront distribution**
   - Point to your S3 bucket
   - Set default root object to `index.html`
   - Add error page routing for SPA

5. **Configure environment**
   - Set `REACT_APP_API_URL` to your backend domain

## Database Backups

### PostgreSQL Backup

```bash
# Backup
pg_dump task_manager > backup.sql

# Restore
psql task_manager < backup.sql
```

### Automated Backups (Cron)

Add to crontab:
```bash
0 2 * * * pg_dump task_manager > /backups/task_manager_$(date +\%Y\%m\%d).sql
```

## Monitoring and Logging

### Application Monitoring
- Use PM2 Plus for Node.js monitoring
- Setup CloudWatch for AWS resources
- Configure error tracking with Sentry

### Log Aggregation
```bash
# PM2 logs
pm2 logs task-manager

# Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

## Performance Optimization

### Backend
- Enable gzip compression
- Use connection pooling for database
- Implement caching strategies
- Monitor and optimize slow queries

### Frontend
- Enable code splitting
- Optimize images
- Use CDN for static assets
- Implement lazy loading

## Security Checklist

- [ ] Change JWT_SECRET to strong random value
- [ ] Use HTTPS/SSL certificates
- [ ] Set secure database passwords
- [ ] Configure CORS properly for production domain
- [ ] Enable rate limiting
- [ ] Setup firewall rules
- [ ] Regular security updates
- [ ] Monitor for suspicious activity
- [ ] Backup database regularly
- [ ] Use environment variables for secrets

## Troubleshooting

### Backend won't start
- Check logs: `pm2 logs task-manager`
- Verify database connection
- Check environment variables

### Frontend not connecting to API
- Verify `REACT_APP_API_URL` is correct
- Check CORS configuration
- Ensure backend is running

### Database connection issues
- Verify PostgreSQL is running
- Check credentials and permissions
- Ensure database exists

## Scaling Considerations

- Use load balancer for multiple backend instances
- Implement database replication
- Use Redis for caching
- Consider microservices architecture
- Implement API versioning
