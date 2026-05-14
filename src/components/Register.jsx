import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { API } from '../api';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password2: '', // For password confirmation
  });

  const { name, email, password, password2 } = formData;

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setError(''); // Clear previous errors
    
    if (password !== password2) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);

    try {
      const { password2, ...registerData } = formData; // Exclude password2 from submission
      const res = await axios.post(
        `${API}/api/auth/register`,
        registerData,
        {
          headers: { "Content-Type": "application/json" }
        }
      );

      console.log("REGISTER RESPONSE:", res.data);

      if (!res.data.token) {
        setError("Registration failed: No token received");
        setLoading(false);
        return;
      }

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      console.error(err.response?.data);
      setError(err.response?.data?.msg || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="flex justify-center items-center mt-10"
    >
      <div className="w-full max-w-md p-8 space-y-6 bg-[#1F2937] rounded-lg shadow-lg border border-gray-700">
        <h1 className="text-2xl font-bold text-center text-white">Create an Account</h1>
        
        {error && <div className="p-3 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">{error}</div>}

        <form onSubmit={onSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="text-sm font-medium text-gray-300">Full Name</label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={onChange}
              required
              className="w-full px-3 py-2 mt-1 border border-gray-600 bg-[#111827] text-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-medium text-gray-300">Email Address</label>
            <input type="email" name="email" value={email} onChange={onChange} required className="w-full px-3 py-2 mt-1 border border-gray-600 bg-[#111827] text-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-medium text-gray-300">Password</label>
            <input type="password" name="password" value={password} onChange={onChange} required minLength="6" className="w-full px-3 py-2 mt-1 border border-gray-600 bg-[#111827] text-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
            <p className="mt-1 text-xs text-gray-400">Must be at least 6 characters long.</p>
          </div>
          <div>
            <label htmlFor="password2" className="text-sm font-medium text-gray-300">Confirm Password</label>
            <input type="password" name="password2" value={password2} onChange={onChange} required minLength="6" className="w-full px-3 py-2 mt-1 border border-gray-600 bg-[#111827] text-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 px-4 text-white font-semibold bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg hover:from-cyan-600 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="text-sm text-center text-gray-400">
          Already have an account? <Link to="/login" className="font-medium text-blue-500 hover:text-cyan-500">Sign in</Link>
        </p>
      </div>
    </motion.div>
  );
};

export default Register;