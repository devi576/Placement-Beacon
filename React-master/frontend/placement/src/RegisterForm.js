import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './styles/RegisterForm.css';

const RegisterForm = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    
    if (username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters long.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email.';
    }

    if (password.length < 6 || password.length > 32) {
      newErrors.password = 'Password must be between 6 and 32 characters.';
    }

    return newErrors;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length === 0) {
      try {
        const response = await axios.post('http://localhost:5000/api/register', {
          username,
          email,
          password,
        });

        if (response.data.success) {
          setUsername('');
          setEmail('');
          setPassword('');
          setTimeout(() => {
            navigate('/login');
          }, 2000);
        }
      } catch (error) {
        setErrors({ server: error.response?.data?.message || 'Server error' });
      }
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="register-form">
      <div className='head'><p className='head1'>Placement Beacon</p><p className='head2'>

"Unlock your potential – your journey begins with a single registration!"</p></div>
      <form onSubmit={handleRegister}>
        <h2>Register</h2>

        <div className="input-group">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
             minLength="3"    
            maxLength="20"
            required
          />
          {errors.username && <p className="error">{errors.username}</p>}
        </div>

        <div className="input-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="input-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            maxLength="32" 
            required
          />
          {errors.password && <p className="error">{errors.password}</p>}
        </div>

        <button type="submit">Register</button>

        {errors.server && (
          <div className="error-message">
            {errors.server}
          </div>
        )}
      </form>

      <p>
        Already have an account?{' '}
        <Link to="/login" className="login-link">
          Login here
        </Link>
      </p>
    </div>
  );
};

export default RegisterForm;
