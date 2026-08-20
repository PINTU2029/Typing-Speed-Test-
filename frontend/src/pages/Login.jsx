import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { Mail, Lock, LogIn } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password
      });

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('username', response.data.username);

      alert('Login successful!');
      navigate('/');
      window.location.reload(); 
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || 'Login failed! Please check your credentials.');
    }
  };

  return (
    <div style={{ background: '#0f0f13', minHeight: '100vh', color: '#fff', paddingTop: '90px' }}>
      <Navbar />
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 90px)', padding: '40px 20px' }}>
        
        <div 
          style={{ 
            background: 'linear-gradient(135deg, #181824 0%, #1e1e2f 100%)', 
            padding: '70px 80px', 
            borderRadius: '28px', 
            width: '100%', 
            maxWidth: '780px', 
            border: '1px solid rgba(97, 175, 239, 0.25)', 
            boxShadow: '0 25px 50px rgba(0,0,0,0.7), 0 0 40px rgba(97, 175, 239, 0.08)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 30px 60px rgba(0,0,0,0.8), 0 0 45px rgba(97, 175, 239, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 25px 50px rgba(0,0,0,0.7), 0 0 40px rgba(97, 175, 239, 0.08)';
          }}
        >
          
          <div style={{ textAlign: 'center', marginBottom: '45px' }}>
            <h2 style={{ color: '#61afef', fontSize: '3.2rem', fontWeight: '900', letterSpacing: '-0.5px', marginBottom: '15px' }}>Welcome Back</h2>
            <p style={{ color: '#cbd5e1', fontSize: '1.3rem' }}>Enter your credentials to access your typing dashboard</p>
          </div>

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1.25rem', color: '#f8fafc', fontWeight: '700' }}>
                <Mail size={24} color="#61afef" /> Email Address
              </label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="Enter Your Email Id"
                required 
                style={{ 
                  width: '100%', 
                  padding: '20px 24px', 
                  borderRadius: '16px', 
                  background: '#12121a', 
                  border: '1px solid #33334d', 
                  color: '#fff', 
                  fontSize: '1.25rem', 
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'all 0.2s ease'
                }}
                onFocus={(e) => { 
                  e.target.style.borderColor = '#61afef'; 
                  e.target.style.boxShadow = '0 0 0 4px rgba(97, 175, 239, 0.2)'; 
                }}
                onBlur={(e) => { 
                  e.target.style.borderColor = '#33334d'; 
                  e.target.style.boxShadow = 'none'; 
                }}
              />
            </div>

            <div style={{ marginBottom: '40px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1.25rem', color: '#f8fafc', fontWeight: '700' }}>
                <Lock size={24} color="#61afef" /> Password
              </label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="••••••••"
                required 
                style={{ 
                  width: '100%', 
                  padding: '20px 24px', 
                  borderRadius: '16px', 
                  background: '#12121a', 
                  border: '1px solid #33334d', 
                  color: '#fff', 
                  fontSize: '1.25rem', 
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'all 0.2s ease'
                }}
                onFocus={(e) => { 
                  e.target.style.borderColor = '#61afef'; 
                  e.target.style.boxShadow = '0 0 0 4px rgba(97, 175, 239, 0.2)'; 
                }}
                onBlur={(e) => { 
                  e.target.style.borderColor = '#33334d'; 
                  e.target.style.boxShadow = 'none'; 
                }}
              />
            </div>

            <button 
              type="submit" 
              style={{ 
                width: '100%', 
                padding: '20px', 
                background: 'linear-gradient(135deg, #61afef 0%, #4ba3e3 100%)', 
                border: 'none', 
                borderRadius: '16px', 
                fontWeight: '800', 
                color: '#12121a', 
                fontSize: '1.4rem', 
                cursor: 'pointer', 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '14px',
                boxShadow: '0 6px 20px rgba(97, 175, 239, 0.35)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.filter = 'brightness(1.1)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(97, 175, 239, 0.55)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.filter = 'brightness(1)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(97, 175, 239, 0.35)';
              }}
            >
              <LogIn size={26} /> Login to Account
            </button>

            <p style={{ marginTop: '35px', textAlign: 'center', fontSize: '1.2rem', color: '#94a3b8' }}>
              Don't have an account?{' '}
              <Link 
                to="/register" 
                style={{ color: '#61afef', textDecoration: 'none', fontWeight: 'bold', transition: 'color 0.2s' }}
                onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
              >
                Register here
              </Link>
            </p>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Login;