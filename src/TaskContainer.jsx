// src/components/TaskContainer.jsx
import { useState, useEffect } from 'react'; // Only import what you actually use
import TaskItem from './TaskItem';

/**
 * TaskContainer - Handles data fetching and layout structure
 */
const TaskContainer = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const response = await fetch('http://localhost/api/tasks.php');
        const data = await response.json();
        setTasks(data);
      } catch (err) {
        console.error("Failed to load tasks from PHP:", err);
      }
    };
    loadTasks();
  }, []);

  return (
    <div className="p-10 max-w-6xl mx-auto">
      {/* Header matching image_38791e.png */}
      <div className="bg-white/40 backdrop-blur-xl border border-white/20 p-4 rounded-[2rem] flex justify-between items-center mb-8">
        <input 
          type="text" 
          placeholder="Looking for a task?" 
          className="bg-white rounded-full px-6 py-2 w-1/3 outline-none shadow-inner"
        />
        <button className="bg-black text-white px-8 py-2 rounded-full font-bold">
          + New task
        </button>
      </div>

      <div className="bg-white/40 backdrop-blur-xl border border-white/20 p-8 rounded-[2rem]">
        <h2 className="text-xl font-bold text-slate-800 mb-6">All tasks</h2>
        <div className="overflow-hidden">
          {tasks.map(task => (
            <TaskItem key={task.id} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskContainer;