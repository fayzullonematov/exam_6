import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() !== "") {
      setTodos([...todos, input]);
      setInput("");
    }
  };

  const handleDelete = (index) => {
    setTodos(todos.filter((a, i) => i !== index));
  };

  return (
    <div className="container">
      <h2>Todo List</h2>

      <div className="inb">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Yangi mashg'ulot qo'shing"
        />
        <button className="add" onClick={handleAdd}>
          +
        </button>
      </div>
      <ul>
        {todos.map((todo, idx) => (
          <li className="activity" key={idx}>
            {todo}{" "}
            <button className="delete" onClick={() => handleDelete(idx)}>
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
