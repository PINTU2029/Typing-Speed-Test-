import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Keyboard, Trophy, User, LogOut } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem('username'); // Login ke waqt hum username save karenge

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    alert('Logged out successfully!');
    navigate('/login');
    window.location.reload(); // Page refresh karke state update karne ke liye
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Keyboard className="brand-icon" />
        <Link to="/" className="brand-title">TypeMaster</Link>
      </div>
      <div className="nav-links">
        <Link to="/" className="nav-link">Practice</Link>
        <Link to="/leaderboard" className="nav-link">
          <Trophy size={18} /> Leaderboard
        </Link>

        {username ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span className="nav-link" style={{ color: '#98c379', fontWeight: 'bold' }}>
              <User size={18} /> {username}
            </span>
            <button onClick={handleLogout} className="logout-btn" style={{ background: '#e06c75', border: 'none', padding: '8px 14px', borderRadius: '6px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px',fontSize: '1.6rem', fontWeight: '600' }}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="nav-link login-btn">
            <User size={18} /> Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;