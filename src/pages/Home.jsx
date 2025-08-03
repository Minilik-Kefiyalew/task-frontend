import React, { useState } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    setTasks([...tasks, task]);
    setTask("");
  };

  return (
    <div className="max-w-xl mx-auto mt-8 bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-semibold text-center text-blue-700 mb-4">Welcome to Task Tracker</h2>

      {/* Task Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Enter new task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="border border-gray-300 p-3 rounded-md"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Add Task
        </button>
      </form>

      {/* Task List */}
      <div className="mt-6">
        <h3 className="text-lg font-medium mb-2 text-gray-700">Your Tasks</h3>
        <ul className="list-disc list-inside space-y-1">
          {tasks.length === 0 ? (
            <li className="text-gray-500">No tasks yet.</li>
          ) : (
            tasks.map((t, index) => <li key={index}>{t}</li>)
          )}
        </ul>
      </div>
    </div>
  );
}
