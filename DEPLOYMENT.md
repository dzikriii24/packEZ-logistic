# Deployment Guide - packEZ

## Prerequisites
- Node.js 18+
- npm atau yarn
- Git

## Local Development

### 1. Clone Repository
```bash
git clone <repository-url>
cd packez-logistics
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Application

#### Option A: Frontend Only (LocalStorage)
```bash
npm run dev
```

#### Option B: Frontend + Backend
```bash
# Terminal 1 - Backend
npm run backend

# Terminal 2 - Frontend
npm run dev
```

#### Option C: Using Scripts
```bash
# Linux/Mac
./start.sh

# Windows
start.bat
```

## Production Deployment

### 1. Build Application
```bash
npm run build
```

### 2. Deploy to Static Hosting

#### Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

#### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

#### GitHub Pages
```bash
# Install gh-pages
npm i -g gh-pages

# Deploy
gh-pages -d dist
```

### 3. Environment Variables
Buat file `.env.production`:
```env
VITE_API_URL=https://your-api-url.com
VITE_APP_NAME=packEZ Logistics
VITE_APP_VERSION=1.0.0
```

## Backend Deployment

### Option 1: JSON Server (Development)
```bash
# Install globally
npm i -g json-server

# Run
json-server --watch backend/db.json --port 3001
```

### Option 2: Express.js (Production)
```javascript
// server.js
const express = require('express');
const cors = require('cors');
const data = require('./backend/db.json');

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.get('/api/users', (req, res) => res.json(data.users));
app.get('/api/pakets', (req, res) => res.json(data.pakets));
app.get('/api/karungs', (req, res) => res.json(data.karungs));
app.get('/api/regions', (req, res) => res.json(data.regions));

// CRUD operations
app.post('/api/pakets', (req, res) => {
  const newPaket = { id: Date.now(), ...req.body };
  data.pakets.push(newPaket);
  res.json(newPaket);
});

app.put('/api/pakets/:id', (req, res) => {
  const index = data.pakets.findIndex(p => p.id == req.params.id);
  if (index !== -1) {
    data.pakets[index] = { ...data.pakets[index], ...req.body };
    res.json(data.pakets[index]);
  } else {
    res.status(404).json({ error: 'Paket not found' });
  }
});

app.delete('/api/pakets/:id', (req, res) => {
  const index = data.pakets.findIndex(p => p.id == req.params.id);
  if (index !== -1) {
    data.pakets.splice(index, 1);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Paket not found' });
  }
});

app.listen(3001, () => {
  console.log('Server running on http://localhost:3001');
});
```

### Option 3: Database Integration
```javascript
// Menggunakan MongoDB
const mongoose = require('mongoose');

const PaketSchema = new mongoose.Schema({
  namaPaket: String,
  namaPenerima: String,
  alamat: String,
  status: { type: String, enum: ['pending', 'intransit', 'delivered'] },
  tanggalTambah: Date,
  catatan: String,
  barcode: String,
  scanTimestamp: Date
});

const Paket = mongoose.model('Paket', PaketSchema);
```

## Docker Deployment

### Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "preview"]
```

### docker-compose.yml
```yaml
version: '3.8'
services:
  frontend:
    build: .
    ports:
      - "3000:3000"
    environment:
      - VITE_API_URL=http://backend:3001
  
  backend:
    image: node:18-alpine
    working_dir: /app
    command: npx json-server --watch /app/backend/db.json --port 3001
    volumes:
      - ./backend:/app/backend
    ports:
      - "3001:3001"
```

### Build & Run
```bash
docker-compose up --build
```

## Performance Optimization

### 1. Code Splitting
```javascript
// Lazy load components
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const KurirDashboard = lazy(() => import('./pages/kurir/KurirDashboard'));
```

### 2. Bundle Analysis
```bash
npm install --save-dev webpack-bundle-analyzer
npm run build
npx webpack-bundle-analyzer dist/assets/*.js
```

### 3. Caching
```javascript
// Service Worker for caching
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}
```

## Monitoring & Analytics

### 1. Error Tracking
```javascript
// Sentry integration
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: 'YOUR_SENTRY_DSN',
  environment: process.env.NODE_ENV
});
```

### 2. Analytics
```javascript
// Google Analytics
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
```

## Security Considerations

### 1. Environment Variables
- Jangan commit file .env
- Gunakan environment variables untuk sensitive data
- Validasi input di frontend dan backend

### 2. CORS Configuration
```javascript
// Backend CORS
app.use(cors({
  origin: ['http://localhost:3000', 'https://yourdomain.com'],
  credentials: true
}));
```

### 3. Authentication
- Implementasi JWT token
- Session management
- Role-based access control

## Troubleshooting

### Common Issues

1. **Build Error**
   ```bash
   # Clear cache
   rm -rf node_modules package-lock.json
   npm install
   npm run build
   ```

2. **Port Already in Use**
   ```bash
   # Kill process on port 3000
   lsof -ti:3000 | xargs kill -9
   ```

3. **CORS Error**
   - Pastikan backend mengizinkan origin frontend
   - Check CORS configuration

4. **Data Not Persisting**
   - Check localStorage di browser
   - Verify Zustand persist configuration

## Maintenance

### 1. Regular Updates
```bash
# Update dependencies
npm update

# Check for vulnerabilities
npm audit
npm audit fix
```

### 2. Backup Data
```bash
# Backup database
cp backend/db.json backup/db-$(date +%Y%m%d).json
```

### 3. Logs
```bash
# Application logs
npm run dev > logs/app.log 2>&1

# Error logs
npm run dev 2> logs/error.log
```

## Support

Jika mengalami masalah:
1. Check console browser untuk error
2. Verify semua dependencies terinstall
3. Pastikan port tidak conflict
4. Check network connectivity
5. Review documentation

---

**packEZ** - Simplifying Logistics Management 🚚📦