import React from 'react';
import { useTasks } from '../store/taskContext';
import TaskItem from './TaskItem';

const TaskList = () => {
  const { tasks } = useTasks();

  if (tasks.length === 0) {
    return <p style={{ textAlign: 'center', marginTop: '20px' }}>No tasks found. Add one above!</p>;
  }

  return (
    <div className="task-list" style={{ marginTop: '20px' }}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;