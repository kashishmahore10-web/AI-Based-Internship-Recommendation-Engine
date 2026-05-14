import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-[#1F2937]/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-700 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">PM-Rec</Link>
        <div className="flex items-center space-x-4 text-white">
          <Link to="/dashboard" className="hover:text-cyan-400">Dashboard</Link>
          <Link to="/profile" className="hover:text-cyan-400">Profile</Link>
          <Link to="/login" className="hover:text-cyan-400">Login</Link>
          <Link to="/register" className="hover:text-cyan-400">Register</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;