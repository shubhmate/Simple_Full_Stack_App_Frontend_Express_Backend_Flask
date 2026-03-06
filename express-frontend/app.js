const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();
const port = 3000;

// app.get('/', (req, res) => {
//   res.send("Hello from Express Frontend!");
// });

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/submit', async (req, res) => {
    const response = await axios.post('http://localhost:5000/process', req.body);
    res.send(response.data.message);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});