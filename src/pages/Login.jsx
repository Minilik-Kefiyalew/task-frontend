import React, { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(""); // Clear error on typing
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { username, email, password } = form;

    // Validation
    if (!/^[A-Z][a-zA-Z]*$/.test(username)) {
      setError("Username must start with a capital letter.");
    } else if (!/^\d{4}$/.test(password)) {
      setError("Password must be exactly 4 digits.");
    } else if (!/^[\w.+-]+@gmail\.com$/.test(email)) {
      setError("Email must end with @gmail.com");
    } else {
      alert("Login successful!");
      setError("");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4 text-center text-blue-600">Login</h2>

      {error && (
        <p className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password (4 digits)"
          value={form.password}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </div>
  );
}
