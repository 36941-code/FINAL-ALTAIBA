const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'content.json');

app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Serve static assets and frontend
app.use(express.static(__dirname));

// Helper: Read content data safely
function readContentData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error reading content file:', err);
  }
  return null;
}

// Helper: Write content data safely
function writeContentData(data) {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing content file:', err);
    return false;
  }
}

// API: Get Full Content
app.get('/api/content', (req, res) => {
  const content = readContentData();
  if (!content) {
    return res.status(500).json({ error: 'Failed to read content data' });
  }
  res.json(content);
});

// API: Save Full Content (Admin)
app.post('/api/content', (req, res) => {
  const { authKey, data } = req.body;
  // Simple admin auth check
  if (authKey !== 'altaiba786' && req.headers['authorization'] !== 'Bearer altaiba786') {
    return res.status(401).json({ error: 'Unauthorized access' });
  }

  if (!data || typeof data !== 'object') {
    return res.status(400).json({ error: 'Invalid data payload' });
  }

  const success = writeContentData(data);
  if (success) {
    res.json({ success: true, message: 'Content updated successfully' });
  } else {
    res.status(500).json({ error: 'Failed to write content to disk' });
  }
});

// API: Submit Pilgrim Booking / Inquiry
app.post('/api/inquiry', (req, res) => {
  const { name, phone, email, journeyType, pilgrims, date, message } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ error: 'Name and phone are required.' });
  }

  const newInquiry = {
    id: Date.now(),
    dateSubmitted: new Date().toISOString(),
    name,
    phone,
    email: email || '',
    journeyType: journeyType || 'General Inquiry',
    pilgrims: pilgrims || 1,
    travelMonth: date || 'Flexible',
    message: message || '',
    status: 'New'
  };

  const content = readContentData() || {};
  if (!Array.isArray(content.inquiries)) {
    content.inquiries = [];
  }
  content.inquiries.unshift(newInquiry);
  writeContentData(content);

  res.json({ success: true, message: 'Inquiry received successfully. Our team will contact you shortly.', inquiry: newInquiry });
});

// API: Admin Authentication Check
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  if (password === 'altaiba786') {
    return res.json({ success: true, token: 'altaiba786', role: 'admin' });
  }
  return res.status(401).json({ success: false, error: 'Invalid admin credentials' });
});

// Multi-Page Dedicated Routes
app.get(['/packages', '/packages.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'packages.html'));
});

app.get(['/departures', '/departures.html', '/schedule'], (req, res) => {
  res.sendFile(path.join(__dirname, 'departures.html'));
});

app.get(['/ziyarat', '/ziyarat.html', '/40-madina-ziyarat'], (req, res) => {
  res.sendFile(path.join(__dirname, 'ziyarat.html'));
});

app.get(['/custom-planner', '/custom-planner.html', '/planner'], (req, res) => {
  res.sendFile(path.join(__dirname, 'custom-planner.html'));
});

app.get(['/services', '/services.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'services.html'));
});

app.get(['/gallery', '/gallery.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'gallery.html'));
});

app.get(['/contact', '/contact.html', '/branches'], (req, res) => {
  res.sendFile(path.join(__dirname, 'contact.html'));
});

// Admin Route
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

// Scroll Animation Route
app.get(['/scroll', '/scroll-animation', '/animation'], (req, res) => {
  res.sendFile(path.join(__dirname, 'scroll-animation', 'index.html'));
});

// Mobile View Simulator Route
app.get(['/phone', '/phone.html', '/mobile', '/mobile-view'], (req, res) => {
  res.sendFile(path.join(__dirname, 'phone.html'));
});

// Default fallback to index.html
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});


app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`AL-TAIBA INTERNATIONAL TOURS & TRAVELS WEB SERVER`);
  console.log(`Server is running at: http://localhost:${PORT}`);
  console.log(`Admin Portal available at: http://localhost:${PORT}/admin`);
  console.log(`====================================================`);
});
