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

const usersFile = path.join(__dirname, 'users.json');

app.post('/api/register', (req, res) => {
  const newUser = req.body;

  let users = [];
  if (fs.existsSync(usersFile)) {
    users = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
  }

  const userExists = users.find(u => u.email === newUser.email);
  if (userExists) {
    return res.status(400).json({ message: 'Користувач з таким email вже існує!' });
  }

  users.push(newUser);
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));

  res.status(201).json({ message: 'Реєстрація успішна!' });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  let users = [];
  if (fs.existsSync(usersFile)) {
    users = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
  }

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    res.status(200).json({ message: 'Вхід успішний!', username: user.username });
  } else {
    res.status(401).json({ message: 'Неправильний email або пароль.' });
  }
});

app.listen(PORT, () => {
  console.log(`Бекенд працює на http://localhost:${PORT}`);
});
