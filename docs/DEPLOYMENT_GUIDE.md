# Deployment Guide

This guide covers deploying the Displaced Hindus Registry application to production.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Backend Deployment](#backend-deployment)
4. [Frontend Deployment](#frontend-deployment)
5. [Database Setup](#database-setup)
6. [Domain & SSL Setup](#domain--ssl-setup)
7. [Monitoring & Maintenance](#monitoring--maintenance)

## Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account or self-hosted MongoDB
- Domain name (optional but recommended)
- Hosting accounts (Vercel/Netlify for frontend, Railway/Render for backend)

## Environment Setup

### Backend Environment Variables

Create a `.env` file with production values:

```env
# Server
PORT=5000
NODE_ENV=production

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/displacedhindus?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_production_secret_key_min_32_chars
JWT_EXPIRE=7d

# Translation API (Optional)
TRANSLATION_API_KEY=your_api_key
TRANSLATION_API_URL=https://translation.googleapis.com/language/translate/v2

# CORS
CLIENT_URL=https://yourdomain.com

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend Environment Variables

Create a `.env.production` file:

```env
VITE_API_URL=https://api.yourdomain.com/api
```

## Backend Deployment

### Option 1: Railway

1. **Create Railway Account**
   - Sign up at [railway.app](https://railway.app)

2. **Deploy from GitHub**
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login to Railway
   railway login
   
   # Initialize project
   railway init
   
   # Link to GitHub repo
   railway link
   ```

3. **Configure Environment Variables**
   - Go to Railway dashboard
   - Add all environment variables from `.env`

4. **Deploy**
   ```bash
   railway up
   ```

### Option 2: Render

1. **Create Render Account**
   - Sign up at [render.com](https://render.com)

2. **Create Web Service**
   - Connect GitHub repository
   - Choose "Node" environment
   - Build Command: `npm install`
   - Start Command: `npm start`

3. **Configure Environment Variables**
   - Add all variables in Render dashboard

4. **Deploy**
   - Render will auto-deploy on git push

### Option 3: Heroku

1. **Install Heroku CLI**
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku
   
   # Windows
   # Download installer from heroku.com
   ```

2. **Create Heroku App**
   ```bash
   heroku create displacedhindus-api
   ```

3. **Add MongoDB Add-on**
   ```bash
   heroku addons:create mongolab:sandbox
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set JWT_SECRET=your_secret_key
   heroku config:set NODE_ENV=production
   # Add other variables...
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

### Option 4: VPS (DigitalOcean/AWS/Linode)

1. **Setup Server**
   ```bash
   # SSH into server
   ssh root@your-server-ip
   
   # Update system
   apt update && apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   apt install -y nodejs
   
   # Install PM2
   npm install -g pm2
   
   # Install Nginx
   apt install nginx -y
   ```

2. **Clone Repository**
   ```bash
   git clone https://github.com/yourusername/displacedhindus.git
   cd displacedhindus/backend
   npm install
   ```

3. **Setup PM2**
   ```bash
   # Create ecosystem file
   pm2 init
   ```
   
   Edit `ecosystem.config.js`:
   ```javascript
   module.exports = {
     apps: [{
       name: 'displacedhindus-api',
       script: './server.js',
       instances: 'max',
       exec_mode: 'cluster',
       env: {
         NODE_ENV: 'production',
         PORT: 5000
       }
     }]
   };
   ```

4. **Start Application**
   ```bash
   pm2 start ecosystem.config.js
   pm2 save
   pm2 startup
   ```

5. **Configure Nginx**
   ```nginx
   # /etc/nginx/sites-available/api.yourdomain.com
   server {
     listen 80;
     server_name api.yourdomain.com;
     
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

   ```bash
   ln -s /etc/nginx/sites-available/api.yourdomain.com /etc/nginx/sites-enabled/
   nginx -t
   systemctl restart nginx
   ```

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd frontend
   vercel
   ```

3. **Configure Production**
   - Set environment variables in Vercel dashboard
   - Configure custom domain

### Option 2: Netlify

1. **Build Project**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy via CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

3. **Configure Redirects**
   Create `public/_redirects`:
   ```
   /* /index.html 200
   ```

### Option 3: GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/displacedhindus",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

## Database Setup

### MongoDB Atlas

1. **Create Cluster**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create free M0 cluster

2. **Configure Access**
   - Add IP whitelist (0.0.0.0/0 for any IP)
   - Create database user

3. **Get Connection String**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/displacedhindus?retryWrites=true&w=majority
   ```

4. **Create Indexes**
   ```javascript
   // Connect to MongoDB and run:
   db.users.createIndex({ email: 1 }, { unique: true })
   db.stories.createIndex({ userId: 1 }, { unique: true })
   db.stories.createIndex({ currentLocation: 1 })
   db.stories.createIndex({ bangladeshLocation: 1 })
   db.stories.createIndex({ createdAt: -1 })
   ```

### Self-Hosted MongoDB

1. **Install MongoDB**
   ```bash
   # Ubuntu
   wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | apt-key add -
   echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-6.0.list
   apt update
   apt install -y mongodb-org
   ```

2. **Configure MongoDB**
   Edit `/etc/mongod.conf`:
   ```yaml
   security:
     authorization: enabled
   net:
     bindIp: 0.0.0.0
   ```

3. **Create Admin User**
   ```javascript
   use admin
   db.createUser({
     user: "admin",
     pwd: "secure_password",
     roles: ["root"]
   })
   ```

4. **Create Application Database**
   ```javascript
   use displacedhindus
   db.createUser({
     user: "appuser",
     pwd: "app_password",
     roles: ["readWrite"]
   })
   ```

## Domain & SSL Setup

### Domain Configuration

1. **Purchase Domain**
   - Register domain from Namecheap, GoDaddy, etc.

2. **Configure DNS**
   ```
   A Record: @ -> Your server IP
   A Record: api -> Your API server IP
   CNAME: www -> yourdomain.com
   ```

### SSL Certificate

#### Using Let's Encrypt (Free)

1. **Install Certbot**
   ```bash
   apt install certbot python3-certbot-nginx
   ```

2. **Generate Certificate**
   ```bash
   certbot --nginx -d yourdomain.com -d www.yourdomain.com -d api.yourdomain.com
   ```

3. **Auto-Renewal**
   ```bash
   certbot renew --dry-run
   ```

#### Using Cloudflare (Free)

1. **Add Site to Cloudflare**
2. **Update Nameservers**
3. **Enable SSL/TLS**
4. **Set SSL mode to "Full (strict)"**

## Monitoring & Maintenance

### Application Monitoring

1. **PM2 Monitoring**
   ```bash
   pm2 monit
   pm2 logs
   ```

2. **Setup PM2 Web Dashboard**
   ```bash
   pm2 install pm2-server-monit
   pm2 web
   ```

### Error Tracking

1. **Sentry Setup**
   ```bash
   npm install @sentry/node
   ```

   ```javascript
   // In server.js
   import * as Sentry from "@sentry/node";
   
   Sentry.init({
     dsn: "YOUR_SENTRY_DSN",
     environment: process.env.NODE_ENV,
   });
   ```

### Backup Strategy

1. **Automated Backups**
   ```bash
   # Create backup script
   cat > /home/backup.sh << 'EOF'
   #!/bin/bash
   DATE=$(date +%Y%m%d_%H%M%S)
   mongodump --uri="mongodb://..." --out=/backups/$DATE
   # Upload to S3 or other storage
   aws s3 cp /backups/$DATE s3://your-bucket/backups/$DATE --recursive
   # Clean old local backups
   find /backups -type d -mtime +7 -exec rm -rf {} +
   EOF
   
   chmod +x /home/backup.sh
   ```

2. **Schedule with Cron**
   ```bash
   crontab -e
   # Add: 0 2 * * * /home/backup.sh
   ```

### Health Checks

1. **UptimeRobot**
   - Create account at uptimerobot.com
   - Add monitors for:
     - API endpoint: https://api.yourdomain.com/api/health
     - Frontend: https://yourdomain.com

2. **Custom Health Check**
   ```javascript
   // Add to server.js
   app.get('/health', async (req, res) => {
     try {
       // Check database connection
       await mongoose.connection.db.admin().ping();
       
       res.json({
         status: 'healthy',
         timestamp: new Date().toISOString(),
         uptime: process.uptime(),
         memory: process.memoryUsage(),
       });
     } catch (error) {
       res.status(503).json({
         status: 'unhealthy',
         error: error.message
       });
     }
   });
   ```

## Security Checklist

- [ ] Use HTTPS everywhere
- [ ] Set secure headers (Helmet.js)
- [ ] Enable CORS properly
- [ ] Use strong JWT secrets
- [ ] Implement rate limiting
- [ ] Regular security updates
- [ ] Database access restrictions
- [ ] Environment variables secured
- [ ] Input validation
- [ ] XSS protection
- [ ] SQL/NoSQL injection prevention
- [ ] Regular backups
- [ ] Monitoring and alerts
- [ ] Error logging
- [ ] Access logs

## Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**
   - Check connection string
   - Verify IP whitelist
   - Check credentials

2. **CORS Errors**
   - Update CLIENT_URL in backend
   - Check API_URL in frontend

3. **502 Bad Gateway**
   - Check if backend is running
   - Verify Nginx configuration
   - Check PM2 status

4. **Build Failures**
   - Clear node_modules and reinstall
   - Check Node version compatibility
   - Verify environment variables

### Useful Commands

```bash
# Check logs
pm2 logs
journalctl -u nginx
tail -f /var/log/nginx/error.log

# Restart services
pm2 restart all
systemctl restart nginx
systemctl restart mongod

# Check status
pm2 status
systemctl status nginx
systemctl status mongod

# Monitor resources
htop
df -h
free -m
```

## Support

For deployment issues:
1. Check application logs
2. Review error messages
3. Consult hosting provider documentation
4. Open issue on GitHub repository
