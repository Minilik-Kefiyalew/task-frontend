import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-6 px-8 shadow-lg mb-6">
      <h1 className="text-4xl font-bold text-center text-white mb-4">
        Task Tracker
      </h1>
      <nav className="flex justify-center space-x-10">
        <Link
          to="/"
          className="text-white text-lg font-medium hover:text-yellow-300 transition-colors duration-200"
        >
          Home
        </Link>
        <Link
          to="/about"
          className="text-white text-lg font-medium hover:text-yellow-300 transition-colors duration-200"
        >
          About
        </Link>
        <Link
          to="/login"
          className="text-white text-lg font-medium hover:text-yellow-300 transition-colors duration-200"
        >
          Login
        </Link>
      </nav>
    </header>
  );
};

export default Header;
