// server/index.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/calculate', (req, res) => {
  try {
    const { expression } = req.body;
    const result = eval(expression); // Caution: eval is risky in real apps
    res.json({ result });
  } catch {
    res.status(400).json({ error: "Invalid expression" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
