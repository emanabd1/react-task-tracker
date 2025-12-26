
import React from 'react';
import { useTasks } from '../store/taskContext';

const TaskItem = ({ task }) => {
  const { deleteTask, toggleTask } = useTasks();

  return (
    <div className="task-item">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <input 
          type="checkbox" 
          checked={task.completed} 
          onChange={() => toggleTask(task.id)} 
        />
        <span className={task.completed ? 'completed' : ''}>
          {task.text}
        </span>
      </div>
      <button 
        onClick={() => deleteTask(task.id)}
        style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
      >
        Delete
      </button>
    </div>
  );
};

export default TaskItem;