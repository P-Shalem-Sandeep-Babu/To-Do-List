import React from 'react';

function TaskList({ tasks, deleteTask, toggleComplete }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
      {tasks.map((task) => (
        <li key={task._id} style={{
          marginBottom: '10px',
          textDecoration: task.completed ? 'line-through' : 'none'
        }}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleComplete(task._id, task.completed)}
            style={{ marginRight: '10px' }}
          />
          {task.title}
          <button
            onClick={() => deleteTask(task._id)}
            style={{ marginLeft: '15px' }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
