# 🚀 Deployment Guide - Neshimat Halev

## 📋 **Current Database System**

### How it works NOW:
- **localStorage** - Browser-based storage (temporary)
- **Session Storage** - For preview mode
- **No real database** - Everything stored locally

### How it SHOULD work for production:
- **JSON File Database** - Simple, reliable, no external dependencies
- **Server API** - Express.js server with file-based storage
- **Persistent Storage** - Data survives server restarts

## 🛠 **Setup for Production**

### Option 1: Simple Hosting (Recommended)

#### 1. Install Dependencies
```bash
npm install
```

#### 2. Start the Server
```bash
npm start
```

#### 3. Access the Site
- **Main Site**: `http://your-domain.com`
- **Admin Panel**: `http://your-domain.com/admin.html`

### Option 2: Advanced Hosting (Heroku, Vercel, etc.)

#### 1. Create a Procfile (for Heroku)
```
web: node server.js
```

#### 2. Set Environment Variables
```bash
PORT=3000
NODE_ENV=production
```

#### 3. Deploy
```bash
git push heroku main
```

## 📁 **File Structure**

```
neshimat-halev/
├── server.js                 # Express server
├── package.json             # Dependencies
├── data/                    # Database files (auto-created)
│   ├── content.json         # Website content
│   ├── users.json           # Admin users
│   └── questionnaire_submissions.json  # Form submissions
├── index.html               # Main site
├── admin.html               # Admin panel
├── questionnaire.html       # Suitability questionnaire
├── styles.css               # Main styles
├── script.js                # Main site JavaScript
├── admin.js                 # Admin panel JavaScript
└── uploads/                 # Logo uploads
```

## 🔐 **Security Setup**

### 1. Change Default Admin Password
Edit `data/users.json`:
```json
{
  "admin": {
    "username": "your-username",
    "password": "your-secure-password",
    "role": "admin"
  }
}
```

### 2. Add Environment Variables
```bash
# For production
export NODE_ENV=production
export ADMIN_USERNAME=your-username
export ADMIN_PASSWORD=your-secure-password
```

## 📊 **Database Files**

### content.json
```json
{
  "hero": {
    "title": "הזמן שלך לחזור לעצמך",
    "subtitle": "תהליך רגשי עדין ומדויק...",
    "emotionalIntro": "לפעמים אתה כבר לא יודע...",
    "tagline": "זה לא טיפול, זו חוויה של ריפוי...",
    "primaryBtnText": "🎯 לבדוק אם זה מתאים לי",
    "secondaryBtnText": "🔍 לחץ כאן לבדוק אם זה מתאים לך"
  }
}
```

### users.json
```json
{
  "admin": {
    "username": "admin",
    "password": "secure-password",
    "role": "admin"
  }
}
```

### questionnaire_submissions.json
```json
{
  "submissions": [
    {
      "id": "1234567890",
      "fullName": "שם מלא",
      "phone": "050-1234567",
      "email": "email@example.com",
      "feelings": ["עומס רגשי", "חרדות / פחדים"],
      "submittedAt": "2024-01-01T12:00:00.000Z"
    }
  ]
}
```

## 🔄 **Migration from localStorage**

### 1. Export Current Data
```javascript
// In browser console
const content = localStorage.getItem('neshimatlev_content');
const submissions = localStorage.getItem('questionnaire_submissions');
console.log('Content:', content);
console.log('Submissions:', submissions);
```

### 2. Import to Server
Copy the exported data to the appropriate JSON files in the `data/` directory.

## 🌐 **Domain Setup**

### 1. Point Domain to Server
- Set DNS A record to your server IP
- Or use CNAME for subdomain

### 2. SSL Certificate (Recommended)
```bash
# Using Let's Encrypt
sudo certbot --nginx -d your-domain.com
```

### 3. Nginx Configuration (Optional)
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 📈 **Monitoring & Backup**

### 1. Regular Backups
```bash
# Backup database files
tar -czf backup-$(date +%Y%m%d).tar.gz data/
```

### 2. Log Monitoring
```bash
# View server logs
tail -f /var/log/your-app.log
```

### 3. Health Check
```bash
# Check if server is running
curl http://your-domain.com/api/health
```

## 🚨 **Troubleshooting**

### Common Issues:

1. **Port already in use**
   ```bash
   lsof -ti:3000 | xargs kill -9
   ```

2. **Permission denied**
   ```bash
   sudo chown -R $USER:$USER data/
   ```

3. **Database files not found**
   ```bash
   mkdir -p data/
   npm start  # This will create default files
   ```

## 📞 **Support**

For deployment issues:
1. Check server logs
2. Verify file permissions
3. Ensure all dependencies are installed
4. Test locally before deploying

---

**Ready to deploy! 🚀** 