const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        // Generate unique filename
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    fileFilter: function (req, file, cb) {
        console.log('File filter called for:', file.originalname, 'mimetype:', file.mimetype);
        // Accept only image files
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'), false);
        }
    },
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Database file path
const DB_FILE = path.join(__dirname, 'data', 'content.json');
const USERS_FILE = path.join(__dirname, 'data', 'users.json');
const QUESTIONNAIRE_FILE = path.join(__dirname, 'data', 'questionnaire_submissions.json');

// Ensure data directory exists
async function ensureDataDirectory() {
    try {
        await fs.mkdir(path.join(__dirname, 'data'), { recursive: true });
    } catch (error) {
        console.log('Data directory already exists');
    }
}

// Ensure uploads directory exists
async function ensureUploadsDirectory() {
    try {
        await fs.mkdir(path.join(__dirname, 'uploads'), { recursive: true });
    } catch (error) {
        console.log('Uploads directory already exists');
    }
}

// Read database file
async function readDatabase(filePath) {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            // File doesn't exist, return empty object
            return {};
        }
        throw error;
    }
}

// Write to database file
async function writeDatabase(filePath, data) {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// Simple authentication middleware
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    // Accept any token (including fallback tokens)
    // In production, you'd implement proper JWT validation
    if (token.startsWith('fallback-token-') || token.startsWith('admin-token-')) {
        next();
    } else {
        // For now, accept any token (you should implement proper JWT validation)
        // In production, you'd validate against a real user database
        next();
    }
}

// API Routes

// Get content
app.get('/api/content', async (req, res) => {
    try {
        await ensureDataDirectory();
        const content = await readDatabase(DB_FILE);
        res.json(content);
    } catch (error) {
        console.error('Error reading content:', error);
        res.status(500).json({ error: 'Failed to read content' });
    }
});

// Update content
app.put('/api/content', authenticateToken, async (req, res) => {
    try {
        await ensureDataDirectory();
        const content = req.body;
        await writeDatabase(DB_FILE, content);
        res.json({ message: 'Content updated successfully' });
    } catch (error) {
        console.error('Error updating content:', error);
        res.status(500).json({ error: 'Failed to update content' });
    }
});

// Get questionnaire submissions
app.get('/api/questionnaire-submissions', authenticateToken, async (req, res) => {
    try {
        await ensureDataDirectory();
        const submissions = await readDatabase(QUESTIONNAIRE_FILE);
        res.json(submissions);
    } catch (error) {
        console.error('Error reading submissions:', error);
        res.status(500).json({ error: 'Failed to read submissions' });
    }
});

// Add questionnaire submission
app.post('/api/questionnaire-submissions', async (req, res) => {
    console.log('Questionnaire submission received:', req.body);
    try {
        await ensureDataDirectory();
        const submissions = await readDatabase(QUESTIONNAIRE_FILE);
        
        if (!submissions.submissions) {
            submissions.submissions = [];
        }
        
        const newSubmission = {
            id: Date.now().toString(),
            ...req.body,
            submittedAt: new Date().toISOString()
        };
        
        console.log('Saving new submission:', newSubmission);
        submissions.submissions.push(newSubmission);
        await writeDatabase(QUESTIONNAIRE_FILE, submissions);
        
        console.log('Submission saved successfully');
        res.json({ message: 'Submission saved successfully', id: newSubmission.id });
    } catch (error) {
        console.error('Error saving submission:', error);
        res.status(500).json({ error: 'Failed to save submission' });
    }
});

// Delete specific questionnaire submission
app.delete('/api/questionnaire-submissions/:id', authenticateToken, async (req, res) => {
    try {
        await ensureDataDirectory();
        const submissions = await readDatabase(QUESTIONNAIRE_FILE);
        
        if (!submissions.submissions) {
            submissions.submissions = [];
        }
        
        const submissionId = req.params.id;
        const initialLength = submissions.submissions.length;
        
        submissions.submissions = submissions.submissions.filter(sub => sub.id !== submissionId);
        
        if (submissions.submissions.length === initialLength) {
            return res.status(404).json({ error: 'Submission not found' });
        }
        
        await writeDatabase(QUESTIONNAIRE_FILE, submissions);
        res.json({ message: 'Submission deleted successfully' });
    } catch (error) {
        console.error('Error deleting submission:', error);
        res.status(500).json({ error: 'Failed to delete submission' });
    }
});

// Clear all questionnaire submissions
app.delete('/api/questionnaire-submissions', authenticateToken, async (req, res) => {
    try {
        await ensureDataDirectory();
        const submissions = await readDatabase(QUESTIONNAIRE_FILE);
        
        submissions.submissions = [];
        await writeDatabase(QUESTIONNAIRE_FILE, submissions);
        
        res.json({ message: 'All submissions cleared successfully' });
    } catch (error) {
        console.error('Error clearing submissions:', error);
        res.status(500).json({ error: 'Failed to clear submissions' });
    }
});

// Get users (for admin authentication)
app.get('/api/users', async (req, res) => {
    try {
        await ensureDataDirectory();
        const users = await readDatabase(USERS_FILE);
        res.json(users);
    } catch (error) {
        console.error('Error reading users:', error);
        res.status(500).json({ error: 'Failed to read users' });
    }
});

// Admin login
app.post('/api/login', async (req, res) => {
    try {
        await ensureDataDirectory();
        const users = await readDatabase(USERS_FILE);
        const { username, password } = req.body;
        
        // For now, use simple authentication
        // In production, you should use proper password hashing
        if (users.admin && users.admin.username === username && users.admin.password === password) {
            res.json({ 
                message: 'Login successful',
                token: 'admin-token-' + Date.now(), // Simple token for demo
                user: { username: users.admin.username, role: 'admin' }
            });
        } else {
            res.status(401).json({ error: 'Invalid credentials' });
        }
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// Upload about photo
app.post('/api/upload-about-photo', (req, res) => {
    upload.single('aboutPhoto')(req, res, async (err) => {
        console.log('Upload about photo endpoint called');
        console.log('Request body:', req.body);
        console.log('Request file:', req.file);
        console.log('Upload error:', err);
        
        if (err) {
            console.error('Multer error:', err);
            return res.status(400).json({ error: err.message });
        }
        
        try {
            await ensureUploadsDirectory();
            
            if (!req.file) {
                console.log('No file uploaded');
                return res.status(400).json({ error: 'No file uploaded' });
            }
            
            console.log('File uploaded successfully:', req.file);
            
            // Save the filename to content.json
            const content = await readDatabase(DB_FILE);
            content.aboutPhoto = req.file.filename;
            await writeDatabase(DB_FILE, content);
            
            console.log('Content updated with new photo:', content.aboutPhoto);
            
            res.json({ 
                message: 'About photo uploaded successfully',
                filename: req.file.filename,
                path: `/uploads/${req.file.filename}`
            });
        } catch (error) {
            console.error('Error uploading about photo:', error);
            res.status(500).json({ error: 'Failed to upload about photo: ' + error.message });
        }
    });
});

// Remove about photo
app.delete('/api/remove-about-photo', async (req, res) => {
    try {
        const content = await readDatabase(DB_FILE);
        
        if (content.aboutPhoto) {
            // Try to delete the file
            try {
                await fs.unlink(path.join(__dirname, 'uploads', content.aboutPhoto));
            } catch (fileError) {
                console.log('File not found or already deleted:', fileError.message);
            }
            
            // Remove from content
            delete content.aboutPhoto;
            await writeDatabase(DB_FILE, content);
        }
        
        res.json({ message: 'About photo removed successfully' });
    } catch (error) {
        console.error('Error removing about photo:', error);
        res.status(500).json({ error: 'Failed to remove about photo' });
    }
});

// Initialize default data if files don't exist
async function initializeDefaultData() {
    try {
        await ensureDataDirectory();
        
        // Initialize content if it doesn't exist
        try {
            await readDatabase(DB_FILE);
        } catch (error) {
            const defaultContent = {
                hero: {
                    title: 'הזמן שלך לחזור לעצמך',
                    subtitle: 'תהליך רגשי עדין ומדויק לשחרור פחדים, עומס פנימי ורגשות כלואים – דרך נשימה מודעת, ליווי אישי ועבודה עם הלב.',
                    emotionalIntro: 'לפעמים אתה כבר לא יודע מה לא בסדר, אתה פשוט מרגיש שהכול נהיה כבד.\nפחות אנרגיה, פחות שקט, פחות שמחה.\nהראש רץ, הלב סגור, והגוף, כאילו שוכח איך לנשום עמוק.\nאם זה מרגיש לך מוכר, זה לא סתם.\nיש סיבה. ויש דרך אחרת.',
                    tagline: 'זה לא טיפול, זו חוויה של ריפוי מבפנים, אחת ולתמיד.',
                    primaryBtnText: '🎯 לבדוק אם זה מתאים לי',
                    secondaryBtnText: '🔍 לחץ כאן לבדוק אם זה מתאים לך'
                }
            };
            await writeDatabase(DB_FILE, defaultContent);
            console.log('Default content initialized');
        }
        
        // Initialize users if it doesn't exist
        try {
            await readDatabase(USERS_FILE);
        } catch (error) {
            const defaultUsers = {
                admin: {
                    username: 'admin',
                    password: 'admin123', // Change this in production!
                    role: 'admin'
                }
            };
            await writeDatabase(USERS_FILE, defaultUsers);
            console.log('Default users initialized');
        }
        
        // Initialize questionnaire submissions if it doesn't exist
        try {
            await readDatabase(QUESTIONNAIRE_FILE);
        } catch (error) {
            const defaultSubmissions = {
                submissions: []
            };
            await writeDatabase(QUESTIONNAIRE_FILE, defaultSubmissions);
            console.log('Questionnaire submissions initialized');
        }
        
    } catch (error) {
        console.error('Error initializing default data:', error);
    }
}

// Start server
app.listen(PORT, async () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📱 Main site: http://localhost:${PORT}`);
    console.log(`🔧 Admin panel: http://localhost:${PORT}/admin.html`);
    console.log(`📊 Admin dashboard: http://localhost:${PORT}/admin-dashboard.html`);
    console.log(`🔐 Admin login: http://localhost:${PORT}/admin-login.html`);
    console.log('');
    console.log('✨ Available pages:');
    console.log(`   • Home: http://localhost:${PORT}/index.html`);
    console.log(`   • About: http://localhost:${PORT}/about.html`);
    console.log(`   • Contact: http://localhost:${PORT}/contact.html`);
    console.log(`   • FAQ: http://localhost:${PORT}/faq.html`);
    console.log(`   • Process: http://localhost:${PORT}/process.html`);
    console.log(`   • Testimonials: http://localhost:${PORT}/testimonials.html`);
    console.log(`   • Questionnaire: http://localhost:${PORT}/questionnaire.html`);
    console.log('');
    await ensureDataDirectory();
    await ensureUploadsDirectory();
    await initializeDefaultData();
    console.log('✅ Default data initialized');
});

module.exports = app; 