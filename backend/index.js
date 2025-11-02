const express = require('express');
const app = express();
const port = 3001;
const cors = require('cors');
const mockData = require('./mock-data');
const { getAuthUrl, getTokens } = require('./google-auth');

app.use(cors());
app.use(express.json());

// Mock API endpoints
app.get('/api/expenses', (req, res) => {
  res.json(mockData.expenses);
});

app.get('/api/incomes', (req, res) => {
  res.json(mockData.incomes);
});

app.get('/api/debts', (req, res) => {
  res.json(mockData.debts);
});

app.get('/api/balances', (req, res) => {
    res.json(mockData.balances);
});

// Redirects the user to Google's consent screen
app.get('/auth/google', (req, res) => {
  const url = getAuthUrl();
  res.redirect(url);
});

// Handles the callback from Google after user consent
app.get('/oauth2callback', async (req, res) => {
  try {
    const { code } = req.query;
    const tokens = await getTokens(code);
    // In a real app, you would save these tokens to a database associated with the user.
    res.json({ message: 'Authentication successful!', tokens });
  } catch (error) {
    console.error('Error during authentication:', error);
    res.status(500).send('Authentication failed.');
  }
});


app.get('/', (req, res) => {
  res.send('Hello from the Personal Financial Management API!');
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
