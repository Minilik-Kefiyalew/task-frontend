import React from "react";

export default function About() {
  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-lg shadow">
      <h2 className="text-3xl font-bold text-blue-700 mb-4 text-center">About Task Tracker</h2>
      
      <p className="text-gray-700 mb-4 leading-relaxed">
        Task Tracker is a simple and efficient web application designed to help you organize, manage, and track your daily tasks with ease. Whether you're a student, professional, or just managing your day-to-day life, this app ensures that you stay focused and productive.
      </p>
      
      <p className="text-gray-700 mb-4 leading-relaxed">
        With a clean user interface and intuitive controls, Task Tracker allows you to:
      </p>
      
      <ul className="list-disc pl-6 text-gray-800 space-y-2">
        <li>Add and manage tasks</li>
        <li>Keep track of completed and pending items</li>
        <li>Stay organized and reduce procrastination</li>
        <li>Access your tasks from anywhere</li>
      </ul>

      <p className="text-gray-700 mt-6 leading-relaxed">
        This project is built using <span className="font-semibold">React</span> and styled with <span className="font-semibold">Tailwind CSS</span>, making it fast, responsive, and modern. It’s a great tool for personal productivity and a solid base for more advanced task management features.
      </p>
    </div>
  );
}
