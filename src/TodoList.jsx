import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, filter, onToggle, onDelete, onEdit }) {
  const filteredTodos =
    filter === "all"
      ? todos
      : filter === "done"
      ? todos.filter((t) => t.completed)
      : todos.filter((t) => !t.completed);

  return (
    <ul className="w-full max-w-lg space-y-3">
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={() => onToggle(todo.id)}
          onDelete={() => onDelete(todo.id)}
          onEdit={() => onEdit(todo)}
        />
      ))}
    </ul>
  );
}

export default TodoList;
