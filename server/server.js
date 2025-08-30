import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';

const app = express();
app.use(cors());

app.get('/deezer', async (req, res) => {
  const q = req.query.q;
  const response = await fetch(`https://api.deezer.com/search?q=${q}`);
  const data = await response.json();
  res.json(data);
});

app.listen(3001, () => console.log('Proxy en http://localhost:3001'));
