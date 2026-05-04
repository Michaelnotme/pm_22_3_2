const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const dataFile = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json());

app.get('/api/resume', (req, res) => {
  fs.readFile(dataFile, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ message: 'Помилка читання файлу' });
    }
    res.json(JSON.parse(data));
  });
});


app.post('/api/resume', (req, res) => {
  const newData = req.body;
  fs.writeFile(dataFile, JSON.stringify(newData, null, 2), 'utf8', (err) => {
    if (err) {
      return res.status(500).json({ message: 'Помилка запису файлу' });
    }
    res.json({ message: 'Дані успішно оновлено на сервері!' });
  });
});

app.get('/', (req, res) => {
  res.send('Бекенд сервер для Angular працює! Перейди на /api/resume для отримання даних.');
});
app.listen(PORT, () => {
  console.log(`Бекенд працює на http://localhost:${PORT}`);
});
