const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
// Serve uploaded images statically so the frontend can preview them
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 1. Temporary Data Storage for To-Do Items
let todos = [
  { id: 1, text: "Connect Week 2 API with React", completed: false }
];

// 2. To-Do API CRUD Endpoints
app.get('/api/todos', (req, res) => res.json(todos));

app.post('/api/todos', (req, res) => {
  const newTodo = { id: Date.now(), text: req.body.text, completed: false };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  todos = todos.map(t => t.id == id ? { ...t, completed: !t.completed } : t);
  res.json({ message: "Task updated successfully" });
});

app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  todos = todos.filter(t => t.id != id);
  res.json({ message: "Task deleted successfully" });
});

// 3. Image Upload Storage Configuration (Multer)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage: storage });

// 4. Image Upload API Endpoint
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
  res.json({ imageUrl: imageUrl });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
