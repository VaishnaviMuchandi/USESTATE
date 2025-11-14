import React, { useState } from "react";

function App() {
  const [task, setTask] = useState(""); 
  const [todos, setTodos] = useState([]); 


  const addTask = () => {
    if (task.trim() === "") return; 
    setTodos([...todos, task]);
    setTask(""); 
  };

 
  const removeTask = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Todo List (useState)</h1>

      <input
        type="text"
        value={task}
        placeholder="Enter a task"
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((t, i) => (
          <li key={i}>
            {t}
            <button onClick={() => removeTask(i)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
