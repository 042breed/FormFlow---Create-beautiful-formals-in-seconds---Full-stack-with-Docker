const express = require('express');
const app = express();

// Allow frontend to talk to backend
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET, POST');
  next();
});
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Save a new signup
app.post('/join', (req, res) => {
  console.log('New signup:', req.body);
  res.json({ message: 'Saved! Welcome ' + req.body.name });
});

app.listen(5000, () => console.log('Backend on 5000'));
