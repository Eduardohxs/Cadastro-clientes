const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();

const browserDistFolder = path.join(__dirname, '../dist/site/browser');

// Log para debug
console.log('Serving from:', browserDistFolder);
console.log('Folder exists:', fs.existsSync(browserDistFolder));

// Serve static files from the browser folder
app.use(express.static(browserDistFolder, {
  maxAge: '1y',
  index: false,
  redirect: false,
}));

// SPA fallback - serve index.csr.html para todas as rotas não encontradas
app.use('*', (req, res) => {
  const indexPath = path.join(browserDistFolder, 'index.csr.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).json({ error: 'Index file not found', path: indexPath });
  }
});

module.exports = app;
