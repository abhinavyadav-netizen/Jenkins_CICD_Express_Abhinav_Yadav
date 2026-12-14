const express = require('express');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
// Flask backend address (set in .env or by pm2 / Jenkins)
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000';

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Escape user text before putting it in the HTML page
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPage({ message = '', type = '', name = '', email = '' } = {}) {
  const box = message ? `<div class="msg ${type}">${escapeHtml(message)}</div>` : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Student Form - Express Frontend</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <div class="card">
    <h1>Student Registration</h1>
    <p class="sub">Express frontend (port 3000) &rarr; Flask backend (port 5000) &rarr; MongoDB Atlas</p>
    ${box}
    <form method="POST" action="/submit">
      <label for="name">Name</label>
      <input type="text" id="name" name="name" value="${escapeHtml(name)}" placeholder="Enter your name">
      <label for="email">Email</label>
      <input type="email" id="email" name="email" value="${escapeHtml(email)}" placeholder="Enter your email">
      <button type="submit">Submit</button>
    </form>
  </div>
</body>
</html>`;
}

app.get('/', (req, res) => {
  res.send(renderPage());
});

// Send the form data to the Flask backend and show the result on the same page
app.post('/submit', async (req, res) => {
  const name = (req.body.name || '').trim();
  const email = (req.body.email || '').trim();

  try {
    const response = await fetch(`${BACKEND_URL}/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email }),
    });
    const data = await response.json();

    if (response.ok) {
      res.send(renderPage({ message: 'Data submitted successfully', type: 'success' }));
    } else {
      res.send(renderPage({ message: data.message || 'Something went wrong', type: 'error', name, email }));
    }
  } catch (err) {
    res.send(renderPage({ message: `Backend error: ${err.message}`, type: 'error', name, email }));
  }
});

if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Express frontend running on port ${PORT}, backend: ${BACKEND_URL}`);
  });
}

module.exports = app;
