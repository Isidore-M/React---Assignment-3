// App.jsx
import { useState, useEffect } from 'react';
import './App.css';

const TaskRow = ({ task, onDelete }) => (
  <div className="task-row">
    <span style={{ flex: 2 }}>{task.name}</span>
    <span style={{ flex: 1, color: '#aaa' }}>{task.role}</span>
    <span style={{ flex: 1 }}>{task.due_date}</span>
    <div style={{ flex: 1 }}>
      <span className={`pill ${task.priority?.toLowerCase() || 'medium'}`}>
        {task.priority}
      </span>
    </div>
    <span style={{ flex: 1 }}>{task.status}</span>
    <div className="actions">
      <button className="action-btn">Edit</button>
      <button className="action-btn" onClick={() => onDelete(task.id)}>Del</button>
    </div>
  </div>
);

function App() {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({
    name: '',
    role: 'General',
    due_date: '',
    priority: 'Medium'
  });

  const fetchTasks = () => {
    fetch('http://localhost/tasktik/api/tasks.php')
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error("Fetch error:", err));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost/tasktik/api/tasks.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask)
      });
      if (response.ok) {
        setIsModalOpen(false);
        setNewTask({ name: '', role: 'General', due_date: '', priority: 'Medium' });
        fetchTasks();
      }
    } catch (err) {
      console.error("Add error:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this task?")) {
      await fetch(`http://localhost/tasktik/api/tasks.php?id=${id}`, { method: 'DELETE' });
      fetchTasks();
    }
  };

  // Local date logic to match your screenshot data (2026-05-04)
  const today = new Date();
  const todayStr = today.getFullYear() + '-' + 
                 String(today.getMonth() + 1).padStart(2, '0') + '-' + 
                 String(today.getDate()).padStart(2, '0');
  
  const todayTasks = tasks.filter(t => t.due_date === todayStr);

  return (
    <div className="main-layout">
      <h1 className="logo">Task<span style={{ color: '#ff6b6b' }}>tik</span></h1>

      <div className="glass-panel search-container">
        <input type="text" className="search-input" placeholder="Looking for a task?" />
        <button className="btn-new-task" onClick={() => setIsModalOpen(true)}>+ New task</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div className="glass-panel">
          <div className="flex-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <h3>Tasks of today</h3>
            <span className="count-tag">{todayTasks.length} tasks</span>
          </div>
        </div>
        <div className="glass-panel">
          <div className="flex-header">
            <h3>Tasks of the week</h3>
            <span className="count-tag">{tasks.length} tasks</span>
          </div>
        </div>
      </div>

      <div className="glass-panel">
        <h3>All tasks</h3>
        {tasks.map(task => (
          <TaskRow key={task.id} task={task} onDelete={handleDelete} />
        ))}
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="glass-panel modal-content">
            <h2>Add New Task</h2>
            <form onSubmit={handleAddTask}>
              <div className="input-group">
                <input 
                  type="text" 
                  placeholder="Task Name" 
                  required 
                  value={newTask.name}
                  onChange={(e) => setNewTask({...newTask, name: e.target.value})}
                />
              </div>

              <div className="input-group">
                <select 
                  value={newTask.role}
                  onChange={(e) => setNewTask({...newTask, role: e.target.value})}
                >
                  <option value="General">General</option>
                  <option value="Home">Home</option>
                  <option value="Work">Work</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="input-group">
                <div className="date-input-wrapper">
                  <input 
                    type="date" 
                    required
                    value={newTask.due_date}
                    onChange={(e) => setNewTask({...newTask, due_date: e.target.value})}
                  />
                  <span className="calendar-icon">📅</span>
                </div>
              </div>

              <div className="input-group">
                <select 
                  value={newTask.priority}
                  onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn-save">Save Task</button>
                <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;