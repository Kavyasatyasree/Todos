import react from 'react';
import './index.css';

function TaskItem({
  taskName,
  index,
  deleteTask,
  startEdit,
  completeTask,
  editIndex,
  editText,
  setEditText,
  editTask
}) {
  return (
    <li className="todo-item">
      {editIndex === index ? (
        <>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <button className='save-btn' onClick={editTask}>Save</button>
        </>
      ) : (
        <>
          <span>{taskName}</span>
          <div className='button-container'>
            <button className='edit-btn' onClick={() => startEdit(index)}>Edit</button>
            <button className='complete-btn' onClick={() => completeTask(index)}>Complete</button>
            <button className='delete-btn' onClick={() => deleteTask(taskName)}>Delete</button>
            </div>
        </>
      )}
    </li>
  );
}

export default TaskItem;
