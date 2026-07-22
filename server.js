const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data', 'items.json');

app.use(express.json());
app.use(express.static('public'));

function ensureDataFile() {
  const dataDir = path.join(__dirname, 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
  }
}

function readItems() {
  ensureDataFile();
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(data);
}

function writeItems(items) {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2));
}

app.get('/api/items', (req, res) => {
  const items = readItems();
  res.json(items);
});

app.post('/api/items', (req, res) => {
  const { name, quantity, addedBy } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'El nombre es requerido' });
  }
  const items = readItems();
  const newItem = {
    id: Date.now().toString(),
    name: name.trim(),
    quantity: quantity ? quantity.trim() : '1',
    addedBy: addedBy ? addedBy.trim() : 'Anónimo',
    addedAt: new Date().toISOString(),
    completed: false
  };
  items.push(newItem);
  writeItems(items);
  res.json(newItem);
});

app.delete('/api/items/:id', (req, res) => {
  const items = readItems();
  const filtered = items.filter(item => item.id !== req.params.id);
  writeItems(filtered);
  res.json({ success: true });
});

app.patch('/api/items/:id/toggle', (req, res) => {
  const items = readItems();
  const item = items.find(i => i.id === req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Item no encontrado' });
  }
  item.completed = !item.completed;
  writeItems(items);
  res.json(item);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
