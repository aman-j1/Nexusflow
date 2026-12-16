require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/mongoose.js');

const authRoutes = require('./Routes/authProfileRoute');
const workspaceRoutes = require('./Routes/workspaceRoute');
const adminRoutes = require('./Routes/superAdminRoute');

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Connect to MongoDB Compass
connectDB();

// 2. Global Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// 3. Modular API Routes
app.use('/api/auth', authRoutes);
app.use('/api/workspace', workspaceRoutes);
app.use('/api/admin', adminRoutes);

// 4. Interactive Swagger UI Documentation (http://localhost:5000/api-docs)
app.get('/api-docs', (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>NexusFlow CRM — Swagger API Docs</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
  <style>body { margin: 0; background: #f8fafc; }</style>
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
  <script>
    window.onload = () => {
      window.ui = SwaggerUIBundle({
        url: '/swagger.json',
        dom_id: '#swagger-ui',
        deepLinking: true,
        presets: [SwaggerUIBundle.presets.apis]
      });
    };
  </script>
</body>
</html>`);
});

// 5. Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'NexusFlow CRM API', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`🚀 NexusFlow CRM Server running at http://localhost:${PORT}`);
    console.log(`   • Main CRM App:  http://localhost:${PORT}/index.html`);
    console.log(`   • Admin Console: http://localhost:${PORT}/admin.html`);
    console.log(`   • Swagger Docs:  http://localhost:${PORT}/api-docs`);
}); 