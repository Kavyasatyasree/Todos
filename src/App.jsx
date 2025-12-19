import { useState } from 'react'
import './App.css'
import TaskItem from './components/TaskItem.jsx'

function App() {
  const [newTask,setNewTask]=useState("")
  const [myTasks,setMyTasks]=useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const [error, setError] = useState("");


  function handleInputChange(e){
    const newValue=e.target.value;

    setNewTask(newValue);
    if (e.target.value.trim() !== "") {
    setError("");
    }
    
  }

  function addTask() {
    if (newTask.trim() === "") {
      setError("⚠️ Please enter a task");
      return;
    }

    setMyTasks(prev => [...prev, newTask]);
    setNewTask("");
    setError(""); 
  }

  function deleteTask(taskName){ 
    setMyTasks(prev=>prev.filter((task)=>task!==taskName))
    }
    const startEdit = (index) => {
    setEditIndex(index);
    setEditText(myTasks[index]);
    };
    const editTask= () => {
    const updatedTasks = [...myTasks];
    updatedTasks[editIndex] = editText;
    setMyTasks(updatedTasks);
    setEditIndex(null);
    setEditText("");
  };

  function completeTask(index) {
    setMyTasks(prev => prev.filter((_, i) => i !== index));
  }

  return (
    <div className='main-container'>
      <div className='todo-container'>
        <h1>Create Todos</h1>
        <input type='text' placeholder='Enter Your Task' className='todo-input'onChange={(e)=>{
          handleInputChange(e)}} value={newTask}/>
        {error && <p className="error-text">{error}</p>}  
        <button className='add-btn' onClick={()=>{addTask()}}>Add Task</button>
        <h1>My Tasks</h1>
        <ul className='todo-list'>
          {myTasks.map((task, index) => (
            <TaskItem
              key={index}
              index={index}
              taskName={task}
              deleteTask={deleteTask}
              startEdit={startEdit}
              editIndex={editIndex}
              editText={editText}
              completeTask={completeTask}
              setEditText={setEditText}
              editTask={editTask}
            />
          ))}
        </ul>
      </div>
      
      
    </div>
  )
}

export default App
