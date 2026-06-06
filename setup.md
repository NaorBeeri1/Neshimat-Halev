# Backend Setup Guide - נשימת הלב

## 🚀 Quick Start

### Prerequisites
- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)

### Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   ```

3. **Development Mode** (with auto-restart)
   ```bash
   npm run dev
   ```

## 📁 File Structure

```
נשימת הלב/
├── Frontend Files
│   ├── index.html              # Main website
│   ├── styles.css              # Website styles
│   ├── script.js               # Website functionality
│   ├── admin-login.html        # Admin login
│   ├── admin.html              # Admin panel
│   ├── admin-dashboard.html    # Admin dashboard
│   ├── admin-styles.css        # Admin styles
│   └── admin.js                # Admin functionality
├── Backend Files
│   ├── server.js               # Main server file
│   ├── package.json            # Dependencies
│   └── data/                   # Data storage (auto-created)
│       ├── content.json        # Website content
│       ├── users.json          # Admin users
│       └── registrations.json  # Workshop registrations
└── Documentation
    ├── README.md               # Main documentation
    └── setup.md                # This file
```

## 🔧 Configuration

### Environment Variables (Optional)
Create a `.env` file in the root directory:

```env
PORT=3000
JWT_SECRET=your-secret-key-here
```

### Default Credentials
- **Username**: `admin`
- **Password**: `neshimatlev2024`

## 🌐 Access URLs

Once the server is running:

- **Main Website**: http://localhost:3000/index.html
- **Admin Login**: http://localhost:3000/admin-login.html
- **Admin Panel**: http://localhost:3000/admin.html
- **Admin Dashboard**: http://localhost:3000/admin-dashboard.html

## 📊 Features

### Backend Features
- ✅ **Content Management**: Save/load website content
- ✅ **User Authentication**: Secure admin login
- ✅ **Registration Management**: Handle workshop registrations
- ✅ **File-based Storage**: No database required
- ✅ **RESTful API**: Clean API endpoints
- ✅ **CORS Support**: Cross-origin requests
- ✅ **JWT Authentication**: Secure token-based auth

### API Endpoints
- `POST /api/login` - Admin authentication
- `GET /api/content` - Get website content
- `PUT /api/content` - Update website content
- `POST /api/register` - Submit workshop registration
- `GET /api/registrations` - Get all registrations (admin)
- `PUT /api/registrations/:id` - Update registration status
- `GET /api/health` - Server health check

## 🔒 Security

- **Password Hashing**: Uses bcrypt for secure password storage
- **JWT Tokens**: Secure authentication tokens
- **Input Validation**: Server-side validation
- **CORS Protection**: Configured for security

## 📈 Data Storage

The backend uses **file-based storage** (no database needed):

- **content.json**: Website content (hero, workshop, syllabus, etc.)
- **users.json**: Admin user accounts
- **registrations.json**: Workshop registrations

All data is automatically backed up and persists between server restarts.

## 🚀 Deployment

### Local Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Environment Variables for Production
```env
PORT=3000
JWT_SECRET=your-production-secret-key
NODE_ENV=production
```

## 🔧 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Change port in .env file or use different port
   PORT=3001 npm start
   ```

2. **Permission denied**
   ```bash
   # Make sure you have write permissions to the project directory
   chmod 755 .
   ```

3. **Node.js version too old**
   ```bash
   # Update Node.js to version 14 or higher
   node --version
   ```

### Logs
Check the console output for:
- Server startup messages
- API request logs
- Error messages

## 📞 Support

For issues or questions:
1. Check the console logs
2. Verify all dependencies are installed
3. Ensure proper file permissions
4. Check network connectivity

## 🔄 Updates

To update the backend:
1. Stop the server
2. Pull latest changes
3. Run `npm install` (if dependencies changed)
4. Restart the server

---

**Backend is now ready! 🎉** 