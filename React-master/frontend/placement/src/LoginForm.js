import React, { use } from 'react'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
import Home from "./Home.js"
import { useState } from 'react'
import "./styles/LoginForm.css"

const LoginForm = () => {
  const [username,setUsername]=useState('')
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('')
  const [message,setMessage]=useState('')
  const [success,setSuccess]=useState('')
  const navigate=useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await axios.post('http://localhost:5000/api/login', { email, password });
      if (response.data.success) {
        setSuccess(true);
        setMessage(response.data.message);
        setEmail('');
        setPassword('');
        setTimeout(() => {
          navigate('/navbar');
        }, 2000);

        localStorage.setItem('userDetails', JSON.stringify({
          username: response.data.username, // Ensure this is returned from your backend
          email: response.data.email,
        }));



      } else {
        setMessage(response.data.message);
        setSuccess(false);
      }
    } catch (err) {
      setSuccess(false);
      console.error("Error during login:", err);
      setMessage(err.response?.data?.message || 'Server error');
    }
  };


  return (
    <div className='login-container'>
  <form onSubmit={handleLogin} className='login-form-container'>
    <h2 className='login-heading'>Login</h2>
    <div className='login-input-group'>
      <label htmlFor='email' className='login-label'>Email:</label>
      <input type="email" id="email" value={email} onChange={(e)=>setEmail(e.target.value)} required autoComplete='off' className='login-input'/>
    </div>

    <div className='login-input-group'>
      <label htmlFor='password' className='login-label'>Password:</label>
      <input type="password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)} required autoComplete='off' className='login-input'/>
    </div>
    <button type='submit' className='login-btn'>Login</button>
    {message && (<div className={success?'login-success-message':'login-error-message'}>{message}</div>)}
    <p className='login-prompt'>
  Don't have an account? <a href='/' className='login-link'>Register here</a><br />
  <a href='/navbar/forgot-password' className='login-link'>Forgot Password?</a>
</p>
  </form>
  
</div>


  );
}

export default LoginForm;