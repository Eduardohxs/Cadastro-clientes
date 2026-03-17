const { AngularNodeAppEngine, writeResponseToNodeResponse } = require('@angular/ssr/node');
const express = require('express');
const path = require('path');

const serverDistFolder = path.join(__dirname, '../dist/site/server');
const browserDistFolder = path.join(__dirname, '../dist/site/browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

// Serve static files from the browser folder
app.use(express.static(browserDistFolder, {
  maxAge: '1y',
  index: false,
  redirect: false,
}));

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

module.exports = app;
