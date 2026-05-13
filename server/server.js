const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 3000;
const FILE_PATH = './data.json';

app.use(cors()); // Дозволяємо фронтенду (порт 4200) стукатися сюди (на порт 3000)
app.use(express.json());

// GET-запит: Віддаємо список навичок фронтенду
app.get('/api/skills', (req, res) => {
  fs.readFile(FILE_PATH, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Помилка читання бази даних' });
    res.json(JSON.parse(data));
  });
});

// POST-запит: Зберігаємо оновлений список навичок
app.post('/api/skills', (req, res) => {
  fs.writeFile(FILE_PATH, JSON.stringify(req.body, null, 2), (err) => {
    if (err) return res.status(500).json({ message: 'Помилка запису в базу даних' });
    res.json({ message: 'Дані успішно збережено!' });
  });
});

// Запускаємо сервер
app.listen(PORT, () => console.log(`Бекенд сервер успішно запущено на порту ${PORT} 🚀`));