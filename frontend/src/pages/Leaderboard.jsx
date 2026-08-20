import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { Trophy, Medal } from 'lucide-react';

const Leaderboard = () => {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/scores/leaderboard');
        setScores(response.data);
      } catch (err) {
        console.error("Failed to fetch leaderboard", err);
      }
    };
    fetchLeaderboard();
  }, []);

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', paddingTop: '100px' }}>
      <Navbar />
      <div style={{ maxWidth: '900px', margin: '30px auto', padding: '0 20px' }}>
        
        {/* Header Section */}
        <div style={{ textAlign: 'center', marginBottom: '35px' }}>
          <h2 style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', fontSize: '2.1rem', fontWeight: '800', color: '#0f172a' }}>
            <Trophy size={36} color="#d97706" /> Global Leaderboard
          </h2>
          <p style={{ color: '#64748b', fontSize: '1.3rem', marginTop: '5px' }}>
            Top typists ranked by speed (WPM) and accuracy across the platform.
          </p>
        </div>

        {/* Table Card */}
        <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f1f5f9', borderBottom: '1px solid #e2e8f0', color: '#475569', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                <th style={{ padding: '18px 24px' }}>Rank</th>
                <th style={{ padding: '18px 24px' }}>Username</th>
                <th style={{ padding: '18px 24px' }}>Speed (WPM)</th>
                <th style={{ padding: '18px 24px' }}>Accuracy</th>
              </tr>
            </thead>
            <tbody>
              {scores.length > 0 ? (
                scores.map((score, index) => {
                  let rankStyle = { color: '#334155', fontWeight: 'bold' };
                  let badge = `#${index + 1}`;

                  if (index === 0) {
                    badge = '🥇 #1';
                    rankStyle = { color: '#d97706', fontWeight: '800' };
                  } else if (index === 1) {
                    badge = '🥈 #2';
                    rankStyle = { color: '#475569', fontWeight: '800' };
                  } else if (index === 2) {
                    badge = '🥉 #3';
                    rankStyle = { color: '#b45309', fontWeight: '800' };
                  }

                  return (
                    <tr key={score._id || index} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ padding: '18px 24px', fontSize: '1.3rem', ...rankStyle }}>
                        {badge}
                      </td>
                      <td style={{ padding: '18px 24px', fontWeight: '600', color: '#1e293b', fontSize: '1.3rem' }}>
                        {score.username}
                      </td>
                      <td style={{ padding: '18px 24px', color: '#2563eb', fontWeight: 'bold', fontSize: '1.4rem' }}>
                        {score.wpm} <span style={{ fontSize: '0.85rem', fontWeight: 'normal', color: '#64748b' }}>WPM</span>
                      </td>
                      <td style={{ padding: '18px 24px', color: '#10b981', fontWeight: 'bold', fontSize: '1.4rem' }}>
                        {score.accuracy}%
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '40px', color: '#94a3b8', fontSize: '1.3rem' }}>
                    No scores found yet. Complete a test and save your score to appear here!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default Leaderboard;