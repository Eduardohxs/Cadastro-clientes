const express = require('express');
const path = require('path');

const app = express();

// Define as pastas de dist
const serverDistFolder = path.join(__dirname, '../dist/site/server');
const browserDistFolder = path.join(__dirname, '../dist/site/browser');

// Serve static files from the browser folder
app.use(express.static(browserDistFolder, {
  maxAge: '1y',
  index: false,
  redirect: false,
}));

// Importar o Angular SSR dinamicamente
let angularApp;
try {
  const { AngularNodeAppEngine, writeResponseToNodeResponse } = require('@angular/ssr/node');
  angularApp = new AngularNodeAppEngine();

  // Handle all other requests with Angular SSR
  app.use('*', (req, res, next) => {
    angularApp
      .handle(req)
      .then((response) => {
        if (response) {
          writeResponseToNodeResponse(response, res);
        } else {
          next();
        }
      })
      .catch((err) => {
        console.error('Angular SSR Error:', err);
        res.status(500).send('Internal Server Error');
      });
  });
} catch (error) {
  console.error('Error loading Angular SSR:', error);
  // Fallback: serve index.html para SSR não disponível
  app.use('*', (req, res) => {
    res.sendFile(path.join(browserDistFolder, 'index.html'));
  });
}

module.exports = app;
