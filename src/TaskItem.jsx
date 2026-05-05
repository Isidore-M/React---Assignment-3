// src/components/TaskItem.jsx

/**
 * TaskItem - Renders a single row based on image_38791e.png
 */
const TaskItem = ({ task }) => {
  // Mapping priority to the specific colors in the design
  const priorityStyles = {
    High: 'bg-red-500',   
    Medium: 'bg-orange-400', 
    Low: 'bg-blue-400'    
  };

  return (
    <div className="flex items-center justify-between bg-white/90 p-4 rounded-xl mb-3 shadow-sm">
      {/* Name and role fields as per your model requirements */}
      <div className="flex-[2] font-medium text-slate-800">{task.name}</div>
      <div className="flex-1 text-slate-400 text-sm">{task.role}</div> 
      
      <div className="flex-1 text-slate-500">{task.due_date || 'No date'}</div>
      <div className="flex-1">
        <span className={`${priorityStyles[task.priority]} text-white px-4 py-1 rounded-full text-xs font-semibold`}>
          {task.priority}
        </span>
      </div>

      <div className="flex-1 flex items-center gap-2">
        <div className={`w-3 h-3 rounded-full ${task.status === 'Completed' ? 'bg-emerald-400' : 'bg-orange-200'}`}></div>
        <span className="text-sm text-slate-600">{task.status}</span>
      </div>

      <div className="flex gap-2">
        <button className="p-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-700 transition-colors">Edit</button>
        <button className="p-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-700 transition-colors">Del</button>
      </div>
    </div>
  );
};

export default TaskItem;