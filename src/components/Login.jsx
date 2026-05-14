import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { API } from '../api';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const { email, password } = formData;

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post(
        `${API}/api/auth/login`,
        formData,
        {
          headers: { "Content-Type": "application/json" }
        }
      );

      console.log("LOGIN RESPONSE:", res.data);

      if (!res.data.token) {
        setError("Login failed: No token received");
        setLoading(false);
        return;
      }

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      console.error("LOGIN ERROR:", err);

      setError(
        err.response?.data?.msg ||
        err.message ||
        "Login failed."
      );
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
        <h1 className="text-2xl font-bold text-center text-white">Sign in to your account</h1>

        {error && <div className="p-3 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">{error}</div>}

        <form onSubmit={onSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="text-sm font-medium text-gray-300">Email Address</label>
            <input type="email" name="email" value={email} onChange={onChange} required className="w-full px-3 py-2 mt-1 border border-gray-600 bg-[#111827] text-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-medium text-gray-300">Password</label>
            <input type="password" name="password" value={password} onChange={onChange} required className="w-full px-3 py-2 mt-1 border border-gray-600 bg-[#111827] text-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <div className="flex items-center justify-end">
            <div className="text-sm">
              <a href="#" className="font-medium text-blue-500 hover:text-cyan-500">Forgot your password?</a>
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 px-4 text-white font-semibold bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg hover:from-cyan-600 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
        <p className="text-sm text-center text-gray-400">
          Don't have an account? <Link to="/register" className="font-medium text-blue-500 hover:text-cyan-500">Register</Link>
        </p>
      </div>
    </motion.div>
  );
};

export default Login;