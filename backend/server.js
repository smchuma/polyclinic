const express = require('express');
const cors = require('cors');
const multer = require('multer');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Papa = require('papaparse');
const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'polycare-secret-2024';

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:5173', 'http://localhost:3000'];
app.use(cors({ origin: (origin, cb) => cb(null, !origin || allowedOrigins.includes(origin) || true) }));
app.use(express.json({ limit: '50mb' }));

let uploadedDataStore = {};

const users = [
  {
    id: 1,
    email: 'admin@polycare.com',
    password: bcrypt.hashSync('admin123', 10),
    name: 'Dr. Sarah Mitchell',
    role: 'Administrator',
    clinic: 'PolyCare Medical Center',
    avatar: 'SM'
  },
  {
    id: 2,
    email: 'demo@polycare.com',
    password: bcrypt.hashSync('demo123', 10),
    name: 'Dr. James Osei',
    role: 'Clinical Analyst',
    clinic: 'PolyCare Medical Center',
    avatar: 'JO'
  }
];

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'No token provided' });
  const token = authHeader.split(' ')[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (['.csv', '.xlsx', '.xls'].includes(ext)) cb(null, true);
    else cb(new Error('Only CSV and Excel files are supported'));
  }
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const payload = { id: user.id, email: user.email, name: user.name, role: user.role, clinic: user.clinic, avatar: user.avatar };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, user: payload });
});

app.get('/api/auth/me', authenticate, (req, res) => {
  res.json({ user: req.user });
});

app.post('/api/upload', authenticate, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  try {
    const filePath = req.file.path;
    const ext = path.extname(req.file.originalname).toLowerCase();
    let data = [];

    if (ext === '.csv') {
      const content = fs.readFileSync(filePath, 'utf8');
      const result = Papa.parse(content, { header: true, skipEmptyLines: true, dynamicTyping: true, transformHeader: h => h.trim().toLowerCase().replace(/\s+/g, '_') });
      data = result.data;
    } else {
      const workbook = xlsx.readFile(filePath);
      const sheetName = workbook.SheetNames[0];
      const rawData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
      data = rawData.map(row => {
        const normalized = {};
        Object.keys(row).forEach(k => { normalized[k.trim().toLowerCase().replace(/\s+/g, '_')] = row[k]; });
        return normalized;
      });
    }

    fs.unlinkSync(filePath);
    uploadedDataStore[req.user.id] = { data, uploadedAt: new Date().toISOString(), filename: req.file.originalname };

    res.json({
      success: true,
      rows: data.length,
      columns: data.length > 0 ? Object.keys(data[0]) : [],
      message: `Successfully processed ${data.length} records from "${req.file.originalname}"`
    });
  } catch (error) {
    try { fs.unlinkSync(req.file.path); } catch {}
    res.status(500).json({ error: 'Failed to process file: ' + error.message });
  }
});

app.get('/api/data', authenticate, (req, res) => {
  const store = uploadedDataStore[req.user.id];
  res.json({ data: store?.data || null, hasData: !!store, uploadedAt: store?.uploadedAt, filename: store?.filename });
});

app.delete('/api/data', authenticate, (req, res) => {
  delete uploadedDataStore[req.user.id];
  res.json({ success: true });
});

app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => console.log(`PolyCare backend running on http://localhost:${PORT}`));
