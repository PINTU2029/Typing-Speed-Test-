import React, { useState, useEffect, useRef } from 'react';
import './TypingBox.css';
import axios from 'axios';
import { Play, RotateCcw, Save, CheckCircle, Clock, Zap, Target } from 'lucide-react';

const sampleParagraph = "the quick brown fox jumps over the lazy dog and the developer builds a fast and modern typing speed platform using the mern stack for coding practice and skill improvement";

const TypingBox = ({ duration = 30 }) => {
  const [text, setText] = useState(sampleParagraph);
  const [input, setInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(duration);
  const [initialTime, setInitialTime] = useState(duration);
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const inputRef = useRef(null);

  // Start Test Manually via Button
  const startTest = () => {
    setIsStarted(true);
    setIsFinished(false);
    setTimeLeft(initialTime);
    setInput("");
    setWpm(0);
    setAccuracy(100);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // Timer logic
  useEffect(() => {
    let timer;
    if (isStarted && timeLeft > 0 && !isFinished) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isFinished) {
      finishTest(input);
    }
    return () => clearInterval(timer);
  }, [isStarted, timeLeft, isFinished, input]);

  // Handle Input Change
  const handleChange = (e) => {
    if (!isStarted) return; // Jab tak start button na dabaye, type na ho
    const val = e.target.value;
    setInput(val);

    if (val.length >= text.length) {
      finishTest(val);
    }
  };

  const finishTest = (typedText) => {
    setIsFinished(true);
    setIsStarted(false);
    calculateScore(typedText);
  };

  const calculateScore = (typedText) => {
    const timeSpent = initialTime - timeLeft > 0 ? initialTime - timeLeft : initialTime;
    const wordsTyped = typedText.trim().split(/\s+/).filter(Boolean).length;
    const calculatedWpm = Math.round((wordsTyped / (timeSpent / 60)) || 0);
    setWpm(calculatedWpm > 0 ? calculatedWpm : 0);

    let correctChars = 0;
    for (let i = 0; i < typedText.length; i++) {
      if (typedText[i] === text[i]) {
        correctChars++;
      }
    }
    const calcAccuracy = typedText.length > 0 ? Math.round((correctChars / typedText.length) * 100) : 100;
    setAccuracy(calcAccuracy);
  };

  const handleSaveScore = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please login first to save your score!');
        return;
      }

      await axios.post('http://localhost:5000/api/scores/save', {
        wpm,
        accuracy
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert('Score saved successfully to Leaderboard! 🎉');
    } catch (err) {
      console.error(err);
      alert('Failed to save score. Make sure you are logged in.');
    }
  };

  const resetTest = () => {
    setInput("");
    setTimeLeft(initialTime);
    setIsStarted(false);
    setIsFinished(false);
    setWpm(0);
    setAccuracy(100);
  };

  return (
    <div className="typing-box-wrapper">
      <div className="typing-card">
        {/* Stats Header with Logos/Icons */}
        <div className="stats-header">
          <div className="stat-item"><Clock size={18} /> Time: <span>{timeLeft}s</span></div>
          <div className="stat-item"><Zap size={18} /> WPM: <span>{wpm}</span></div>
          <div className="stat-item"><Target size={18} /> Accuracy: <span>{accuracy}%</span></div>
        </div>

        <div className="text-display-area">
          {text.split("").map((char, index) => {
            let color = "#a0aec0";
            if (index < input.length) {
              color = input[index] === char ? "#48bb78" : "#f56565";
            }
            return (
              <span key={index} style={{ color, backgroundColor: index === input.length ? '#e2e8f0' : 'transparent' }}>
                {char}
              </span>
            );
          })}
        </div>

        <textarea
          ref={inputRef}
          value={input}
          onChange={handleChange}
          disabled={!isStarted || isFinished}
          placeholder={isStarted ? "Start typing the text above..." : "Click 'Start Test' button to begin..."}
          className="modern-typing-input"
          rows={3}
        />

        <div className="typing-actions">
          {!isStarted && !isFinished && (
            <button onClick={startTest} className="start-typing-btn">
              <Play size={18} /> Start Test
            </button>
          )}

          {isStarted && !isFinished && (
            <button onClick={() => finishTest(input)} className="submit-test-btn">
              <CheckCircle size={18} /> Submit Test Now
            </button>
          )}

          {isFinished && (
            <div className="result-actions-box">
              <div className="result-summary">
                <h3><CheckCircle size={22} color="#2f855a" /> Test Completed! 🎉</h3>
                <p>Speed: <strong>{wpm} WPM</strong> | Accuracy: <strong>{accuracy}%</strong></p>
              </div>
              <div className="action-buttons-group">
                <button onClick={handleSaveScore} className="save-score-btn">
                  <Save size={18} /> Save to Leaderboard
                </button>
                <button onClick={resetTest} className="try-again-btn">
                  <RotateCcw size={18} /> Try Again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TypingBox;