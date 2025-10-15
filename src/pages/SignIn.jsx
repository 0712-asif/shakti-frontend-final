import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';

const SignIn = ({ onLogin }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await API.post('/api/auth/login', formData);
      if (response.data && response.data.token) {
        // PERMANENT FIX: Pass both user and token to the login function
        onLogin(response.data.user, response.data.token);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2 className="auth-title">Sign In to Shakti</h2>
        <p className="auth-subtitle">Welcome back! Please sign in to your account.</p>
        {error && <div className="error-message" style={{textAlign: 'center'}}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Enter your email" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} required placeholder="Enter your password" />
          </div>
          <button type="submit" className="auth-btn">Sign In</button>
        </form>
        <p style={{textAlign: 'center', marginTop: '20px'}}>
          Don't have an account? <Link to="/signup" className="auth-link">Create Account</Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;