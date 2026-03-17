const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();

const browserDistFolder = path.join(__dirname, '../dist/site/browser');

console.log('Serving from:', browserDistFolder);
console.log('Folder exists:', fs.existsSync(browserDistFolder));

// Serve static files from the browser folder
app.use(express.static(browserDistFolder, {
  maxAge: '1y',
  etag: false,
}));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// SPA fallback - serve index.csr.html para todas as rotas não encontradas
app.use('*', (req, res) => {
  const indexPath = path.join(browserDistFolder, 'index.csr.html');
  
  console.log(`Request: ${req.method} ${req.path}`);
  console.log(`Serving: ${indexPath}`);
  console.log(`Exists: ${fs.existsSync(indexPath)}`);
  
  if (fs.existsSync(indexPath)) {
    // Lê o arquivo e ajusta os caminhos se necessário
    let html = fs.readFileSync(indexPath, 'utf-8');
    
    // Garante que os caminhos estejam corretos
    html = html.replace(/href="(?!.*:\/\/)(?!\/)/g, 'href="/');
    html = html.replace(/src="(?!.*:\/\/)(?!\/)/g, 'src="/');
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(html);
  } else {
    res.status(404).json({ error: 'Index file not found', path: indexPath });
  }
});

module.exports = app;
