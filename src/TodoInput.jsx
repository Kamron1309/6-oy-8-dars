import React, { useState, useEffect } from "react";

function TodoInput({ onAdd, editTask }) {
  const [input, setInput] = useState("");

  useEffect(() => {
    if (editTask) setInput(editTask.text);
  }, [editTask]);

  const handleSubmit = () => {
    if (input.trim() === "") return;
    onAdd(input);
    setInput("");
  };

  return (
    <div className="w-full max-w-lg bg-white shadow rounded-lg p-4 mb-6">
      <div className="flex items-center border rounded overflow-hidden">
        <input
          type="text"
          placeholder="New Todo"
          className="flex-1 px-3 py-2 focus:outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </div>
      <button
        onClick={handleSubmit}
        className="w-full mt-3 bg-teal-500 text-white py-2 rounded hover:bg-teal-600"
      >
        {editTask ? "Update task" : "Add new task"}
      </button>
    </div>
  );
}

export default TodoInput;
