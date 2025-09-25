import React from "react";

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  return (
    <li className="flex items-center justify-between bg-white p-3 rounded shadow">
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
        />
        <span
          className={`${todo.completed ? "line-through text-red-500" : ""}`}
        >
          {todo.text}
        </span>
      </div>
      <div className="flex space-x-2">
        <button
          onClick={onEdit}
          className="text-yellow-500 hover:text-yellow-700"
        >
          ✏️
        </button>
        <button
          onClick={onDelete}
          className="text-red-500 hover:text-red-700"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
