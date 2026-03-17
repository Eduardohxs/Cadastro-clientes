const { AngularNodeAppEngine, writeResponseToNodeResponse } = require('@angular/ssr/node');
const express = require('express');
const { dirname, resolve } = require('path');
const { fileURLToPath } = require('url');

// Get the current directory path in CommonJS
const __filename = process.argv[1];
const __dirname = dirname(__filename);

const serverDistFolder = resolve(__dirname, '../dist/site/server');
const browserDistFolder = resolve(__dirname, '../dist/site/browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

// Serve static files from browser folder
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  })
);

// Handle all other requests with Angular
app.use('/**', (req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next()
    )
    .catch(next);
});

module.exports = app;
