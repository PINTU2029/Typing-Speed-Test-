import React from 'react';
import './ResultModal.css';
import { Trophy, Target, Zap, RotateCcw } from 'lucide-react';

const ResultModal = ({ wpm, accuracy, correctChars, incorrectChars, onRestart }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Test Completed!</h2>
        
        <div className="result-stats-grid">
          <div className="stat-card">
            <Zap className="stat-icon" />
            <span className="stat-label">WPM</span>
            <span className="stat-value">{wpm}</span>
          </div>

          <div className="stat-card">
            <Target className="stat-icon" />
            <span className="stat-label">Accuracy</span>
            <span className="stat-value">{accuracy}%</span>
          </div>
        </div>

        <div className="extra-stats">
          <p>Correct Characters: <span className="correct-text">{correctChars}</span></p>
          <p>Mistakes: <span className="incorrect-text">{incorrectChars}</span></p>
        </div>

        <button onClick={onRestart} className="restart-button">
          <RotateCcw size={18} /> Try Again
        </button>
      </div>
    </div>
  );
};

export default ResultModal;