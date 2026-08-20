import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { User, Mail, Lock, UserPlus } from 'lucide-react';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        username,
        email,
        password
      });

      console.log(response.data);
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || 'Registration failed! Please try again.');
    }
  };

  return (
    <div style={{ background: '#0f0f13', minHeight: '100vh', color: '#fff', paddingTop: '90px' }}>
      <Navbar />
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 90px)', padding: '40px 20px' }}>
        
        {/* Wide Card with Increased Font Sizes */}
        <div 
          style={{ 
            background: 'linear-gradient(135deg, #181824 0%, #1e1e2f 100%)', 
            padding: '60px 75px', 
            borderRadius: '24px', 
            width: '100%', 
            maxWidth: '720px', 
            border: '1px solid rgba(152, 195, 121, 0.2)', 
            boxShadow: '0 20px 40px rgba(0,0,0,0.6), 0 0 30px rgba(152, 195, 121, 0.05)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY-4px)';
            e.currentTarget.style.boxShadow = '0 25px 50px rgba(0,0,0,0.7), 0 0 35px rgba(152, 195, 121, 0.15)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.6), 0 0 30px rgba(152, 195, 121, 0.05)';
          }}
        >
          
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ color: '#98c379', fontSize: '2.8rem', fontWeight: '800', letterSpacing: '-0.5px', marginBottom: '12px' }}>Create Account</h2>
            <p style={{ color: '#abb2bf', fontSize: '1.2rem' }}>Join TypeMaster to save your scores and compete globally</p>
          </div>

          <form onSubmit={handleRegister}>
            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', fontSize: '1.15rem', color: '#e2e8f0', fontWeight: '600' }}>
                <User size={20} color="#98c379" /> Username
              </label>
              <input 
                type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                placeholder="Enter Username"
                required 
                style={{ 
                  width: '100%', 
                  padding: '18px 22px', 
                  borderRadius: '14px', 
                  background: '#12121a', 
                  border: '1px solid #2d2d44', 
                  color: '#fff', 
                  fontSize: '1.15rem', 
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'all 0.2s ease'
                }}
                onFocus={(e) => { 
                  e.target.style.borderColor = '#98c379'; 
                  e.target.style.boxShadow = '0 0 0 3px rgba(152, 195, 121, 0.15)'; 
                }}
                onBlur={(e) => { 
                  e.target.style.borderColor = '#2d2d44'; 
                  e.target.style.boxShadow = 'none'; 
                }}
              />
            </div>

            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', fontSize: '1.15rem', color: '#e2e8f0', fontWeight: '600' }}>
                <Mail size={20} color="#98c379" /> Email Address
              </label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="Enter your Email ID"
                required 
                style={{ 
                  width: '100%', 
                  padding: '18px 22px', 
                  borderRadius: '14px', 
                  background: '#12121a', 
                  border: '1px solid #2d2d44', 
                  color: '#fff', 
                  fontSize: '1.15rem', 
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'all 0.2s ease'
                }}
                onFocus={(e) => { 
                  e.target.style.borderColor = '#98c379'; 
                  e.target.style.boxShadow = '0 0 0 3px rgba(152, 195, 121, 0.15)'; 
                }}
                onBlur={(e) => { 
                  e.target.style.borderColor = '#2d2d44'; 
                  e.target.style.boxShadow = 'none'; 
                }}
              />
            </div>

            <div style={{ marginBottom: '35px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', fontSize: '1.15rem', color: '#e2e8f0', fontWeight: '600' }}>
                <Lock size={20} color="#98c379" /> Password
              </label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="••••••••"
                required 
                style={{ 
                  width: '100%', 
                  padding: '18px 22px', 
                  borderRadius: '14px', 
                  background: '#12121a', 
                  border: '1px solid #2d2d44', 
                  color: '#fff', 
                  fontSize: '1.15rem', 
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'all 0.2s ease'
                }}
                onFocus={(e) => { 
                  e.target.style.borderColor = '#98c379'; 
                  e.target.style.boxShadow = '0 0 0 3px rgba(152, 195, 121, 0.15)'; 
                }}
                onBlur={(e) => { 
                  e.target.style.borderColor = '#2d2d44'; 
                  e.target.style.boxShadow = 'none'; 
                }}
              />
            </div>

            {/* Register Button with Large Font */}
            <button 
              type="submit" 
              style={{ 
                width: '100%', 
                padding: '18px', 
                background: 'linear-gradient(135deg, #98c379 0%, #7ec654 100%)', 
                border: 'none', 
                borderRadius: '14px', 
                fontWeight: 'bold', 
                color: '#12121a', 
                fontSize: '1.25rem', 
                cursor: 'pointer', 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                boxShadow: '0 4px 15px rgba(152, 195, 121, 0.3)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.filter = 'brightness(1.1)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(152, 195, 121, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.filter = 'brightness(1)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(152, 195, 121, 0.3)';
              }}
            >
              <UserPlus size={22} /> Register Account
            </button>

            <p style={{ marginTop: '30px', textAlign: 'center', fontSize: '1.1rem', color: '#a0aec0' }}>
              Already have an account?{' '}
              <Link 
                to="/login" 
                style={{ color: '#61afef', textDecoration: 'none', fontWeight: 'bold', transition: 'color 0.2s' }}
                onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
              >
                Login here
              </Link>
            </p>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Register;