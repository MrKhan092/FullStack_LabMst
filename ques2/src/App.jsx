import React, { useState } from "react";

const App = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    if (task.trim() !== "") {
      setTodos([...todos, task]);
      alert(`Task "${task}" added!`);
      setTask("");
    }
  };

  const deleteTask = (index) => {
    const deletedTask = todos[index];
    setTodos(todos.filter((_, i) => i !== index));
    alert(`Task "${deletedTask}" deleted!`);
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Simple To-Do App</h1>
      <div className="flex mb-4">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task"
          className="border p-2 flex-grow"
        />
        <button onClick={addTask} className="ml-2 border px-4">
          Add
        </button>
      </div>
      <ul>
        {todos.map((todo, index) => (
          <li key={index} className="flex justify-between border p-2 mb-2">
            {todo}
            <button
              onClick={() => deleteTask(index)}
              className="text-red-500"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
