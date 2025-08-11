const express = require('express');
const db = require('./db');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  db.query('SELECT NOW() as time', (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(`✅ DB time: ${result[0].time}`);
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
