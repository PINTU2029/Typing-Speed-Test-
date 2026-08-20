import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import TypingBox from '../components/TypingBox';
import Footer from '../components/Footer'; // Footer import kiya gaya hai
import { Play, Award, BarChart2 } from 'lucide-react';
import axios from 'axios';
import './Home.css';

const Home = () => {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'test', 'results', 'certificate'
  const [selectedTime, setSelectedTime] = useState(30);
  const [userScores, setUserScores] = useState([]);

  const startTestWithTime = (seconds) => {
    setSelectedTime(seconds);
    setActiveTab('test');
  };

  // Fetch user scores when Results tab is opened
  const handleResultsClick = async () => {
    setActiveTab('results');
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const res = await axios.get('http://localhost:5000/api/scores/leaderboard');
      setUserScores(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="home-container">
      <Navbar />

      <div className="main-content-layout">
        {/* Sidebar Menu */}
        <div className="sidebar-menu">
          <button 
            className={`sidebar-btn ${activeTab === 'dashboard' || activeTab === 'test' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <Play size={18} /> Type Test
          </button>
          <button 
            className={`sidebar-btn ${activeTab === 'results' ? 'active' : ''}`}
            onClick={handleResultsClick}
          >
            <BarChart2 size={18} /> Results
          </button>
          <button 
            className={`sidebar-btn ${activeTab === 'certificate' ? 'active' : ''}`}
            onClick={() => setActiveTab('certificate')}
          >
            <Award size={18} /> Certificate
          </button>
        </div>

        {/* Dynamic Display Area */}
        <div className="content-area">
          {activeTab === 'dashboard' && (
            <div className="dashboard-view">
              <div className="hero-banner">
                <h1>Typing Test</h1>
                <p>Choose your test duration and test how fast and accurate you type</p>
              </div>

              <h3 className="section-title">Select Test Duration</h3>
              
              <div className="test-cards-grid">
                <div className="action-card duration-card">
                  <div className="card-info">
                    <div className="icon-box"><Play size={20} color="#fff" /></div>
                    <div>
                      <h3>30 Seconds Test</h3>
                      <span>⏱️ 30s Quick Test</span>
                    </div>
                  </div>
                  <button className="start-test-btn" onClick={() => startTestWithTime(30)}>START</button>
                </div>

                <div className="action-card duration-card">
                  <div className="card-info">
                    <div className="icon-box"><Play size={20} color="#fff" /></div>
                    <div>
                      <h3>1 Minute Test</h3>
                      <span>⏱️ 60s Standard Test</span>
                    </div>
                  </div>
                  <button className="start-test-btn" onClick={() => startTestWithTime(60)}>START</button>
                </div>

                <div className="action-card duration-card">
                  <div className="card-info">
                    <div className="icon-box"><Play size={20} color="#fff" /></div>
                    <div>
                      <h3>1 Minute 30 Seconds</h3>
                      <span>⏱️ 90s Intermediate Test</span>
                    </div>
                  </div>
                  <button className="start-test-btn" onClick={() => startTestWithTime(90)}>START</button>
                </div>

                <div className="action-card duration-card">
                  <div className="card-info">
                    <div className="icon-box"><Play size={20} color="#fff" /></div>
                    <div>
                      <h3>2 Minutes Test</h3>
                      <span>⏱️ 120s Endurance Test</span>
                    </div>
                  </div>
                  <button className="start-test-btn" onClick={() => startTestWithTime(120)}>START</button>
                </div>

                <div className="action-card duration-card">
                  <div className="card-info">
                    <div className="icon-box"><Play size={20} color="#fff" /></div>
                    <div>
                      <h3>3 Minutes Test</h3>
                      <span>⏱️ 180s Pro Test</span>
                    </div>
                  </div>
                  <button className="start-test-btn" onClick={() => startTestWithTime(180)}>START</button>
                </div>
              </div>

              <h3 className="section-title" style={{ marginTop: '30px' }}>Certificate Levels</h3>
              
              <div className="cert-card">
                <div className="cert-left">
                  <span className="medal-icon gold">🥇</span>
                  <div>
                    <h4>Gold certificate</h4>
                    <p>8% of users reached this level (70 WPM, 99.5% Accuracy)</p>
                  </div>
                </div>
              </div>
              <div className="cert-card">
                <div className="cert-left">
                  <span className="medal-icon silver">🥈</span>
                  <div>
                    <h4>Silver certificate</h4>
                    <p>21% of users reached this level (50 WPM, 98.5% Accuracy)</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'test' && (
            <div className="test-view">
              <button className="back-btn" onClick={() => setActiveTab('dashboard')}>← Back to Dashboard</button>
              <TypingBox duration={selectedTime} />
            </div>
          )}

          {activeTab === 'results' && (
            <div className="results-view" style={{ background: '#fff', padding: '30px', borderRadius: '12px', border: '1px solid #eaeef2' }}>
              <h2>Your Test Results & History</h2>
              <p style={{ color: '#666', marginBottom: '20px' }}>Here are the recent typing scores recorded on the platform:</p>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: '#f7fafc', borderBottom: '1px solid #e2e8f0', color: '#4a5568' }}>
                    <th style={{ padding: '12px' }}>User</th>
                    <th style={{ padding: '12px' }}>Speed</th>
                    <th style={{ padding: '12px' }}>Accuracy</th>
                  </tr>
                </thead>
                <tbody>
                  {userScores.map((score, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #edf2f7' }}>
                      <td style={{ padding: '12px', fontWeight: '600' }}>{score.username}</td>
                      <td style={{ padding: '12px', color: '#3182ce', fontWeight: 'bold' }}>{score.wpm} WPM</td>
                      <td style={{ padding: '12px', color: '#48bb78', fontWeight: 'bold' }}>{score.accuracy}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button className="back-btn" style={{ marginTop: '20px' }} onClick={() => setActiveTab('dashboard')}>← Back to Dashboard</button>
            </div>
          )}

          {activeTab === 'certificate' && (
            <div className="certificate-view" style={{ background: '#fff', padding: '40px', borderRadius: '12px', border: '1px solid #eaeef2', textAlign: 'center' }}>
              <Award size={64} color="#d69e2e" style={{ marginBottom: '15px' }} />
              <h2>Typing Certificates</h2>
              <p style={{ color: '#666', maxWidth: '500px', margin: '10px auto 25px auto' }}>
                Complete typing tests and achieve Gold (70+ WPM), Silver (50+ WPM), or Bronze (40+ WPM) levels to earn your official platform badges!
              </p>
              <button className="start-test-btn" onClick={() => setActiveTab('dashboard')}>Take a Test Now</button>
            </div>
          )}
        </div>
      </div>

      {/* Footer added here */}
      <Footer />
    </div>
  );
};

export default Home;