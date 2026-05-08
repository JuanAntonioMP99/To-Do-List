import React from "react";

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li className="todo-item">
      <div>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className={`todo-text ${todo.completed ? "completed" : ""}`}>
          {todo.text}
        </span>
      </div>
      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        🗑️
      </button>
    </li>
  );
};

export default TodoItem;

