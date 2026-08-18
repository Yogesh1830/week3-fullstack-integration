import React, { useState, useEffect } from 'react';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState('');

  // Fetch all tasks on component mount
  useEffect(() => {
    fetch('http://localhost:5000/api/todos')
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  // Add Task to Backend
  const addTodo = async (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    const res = await fetch('http://localhost:5000/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: task })
    });
    const newTodo = await res.json();
    setTodos([...todos, newTodo]);
    setTask('');
  };

  // Toggle Completed Status
  const toggleTodo = async (id) => {
    await fetch(`http://localhost:5000/api/todos/${id}`, { method: 'PUT' });
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  // Delete Task
  const deleteTodo = async (id) => {
    await fetch(`http://localhost:5000/api/todos/${id}`, { method: 'DELETE' });
    setTodos(todos.filter(t => t.id !== id));
  };

  // Upload Image File to Backend
  const handleImageUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) return alert("Please select an image first");

    const formData = new FormData();
    formData.append('image', selectedFile);

    const res = await fetch('http://localhost:5000/api/upload', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    setUploadedImageUrl(data.imageUrl);
  };

  return (
    <div style={{ padding: '30px', maxWidth: '500px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      {/* Task 1: To-Do App Section */}
      <h2>Full Stack To-Do List</h2>
      <form onSubmit={addTodo} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input type="text" value={task} onChange={e => setTask(e.target.value)} placeholder="New task..." style={{ flex: 1, padding: '8px' }} />
        <button type="submit" style={{ padding: '8px 12px' }}>Add</button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(t => (
          <li key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #ddd' }}>
            <span onClick={() => toggleTodo(t.id)} style={{ textDecoration: t.completed ? 'line-through' : 'none', cursor: 'pointer' }}>{t.text}</span>
            <button onClick={() => deleteTodo(t.id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Delete</button>
          </li>
        ))}
      </ul>

      {/* Task 2: Image Upload Section */}
      <h2 style={{ marginTop: '40px' }}>Image Upload Feature</h2>
      <form onSubmit={handleImageUpload} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="file" accept="image/*" onChange={e => setSelectedFile(e.target.files[0])} />
        <button type="submit" style={{ padding: '10px', background: '#0070f3', color: '#fff', border: 'none', cursor: 'pointer' }}>Upload & Preview</button>
      </form>
      {uploadedImageUrl && (
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <h4>Uploaded Preview:</h4>
          <img src={uploadedImageUrl} alt="Uploaded preview" style={{ maxWidth: '100%', height: 'auto', borderRadius: '5px' }} />
        </div>
      )}
    </div>
  );
}
