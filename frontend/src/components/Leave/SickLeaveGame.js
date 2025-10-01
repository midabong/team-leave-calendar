import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { format, addDays } from 'date-fns';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import SpinWheel from './SpinWheel';
import './SickLeaveGame.css';

const SickLeaveGame = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();
  
  const [gameState, setGameState] = useState('spinning'); // spinning, result, submitting
  const [selectedExcuse, setSelectedExcuse] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false); // Prevent duplicate submissions
  const [formData, setFormData] = useState({
    startDate: format(new Date(), 'yyyy-MM-dd'),
    endDate: format(new Date(), 'yyyy-MM-dd'),
    duration: '1'
  });

  // Fun sick leave excuses
  const excuses = [
    { emoji: '🤧', text: "Caught a rare case of the Monday Blues (actual fever included!)", category: "Classic" },
    { emoji: '🦷', text: "Emergency dental appointment - tooth decided to stage a rebellion", category: "Dental Drama" },
    { emoji: '🤢', text: "Food poisoning from that questionable sushi... never again!", category: "Food Fail" },
    { emoji: '😴', text: "Acute case of exhaustion - my bed has taken me hostage", category: "Rest Required" },
    { emoji: '🤕', text: "Minor accident - tripped over my own ambition", category: "Oops!" },
    { emoji: '🌡️', text: "Running a fever higher than my productivity goals", category: "Fever Dream" },
    { emoji: '😷', text: "Mysterious illness - definitely not binge-watching related", category: "Mystery Malady" },
    { emoji: '🏥', text: "Doctor's orders: Stay home and contemplate life choices", category: "Doc's Orders" },
    { emoji: '💊', text: "Side effects from new medication include extreme couch gravity", category: "Medication Mishap" },
    { emoji: '🤒', text: "Immune system threw a surprise party... I wasn't invited", category: "Sick & Tired" },
    { emoji: '🦠', text: "Caught by the office plague - patient zero strikes again!", category: "Contagious" },
    { emoji: '😵', text: "Vertigo attack - the world won't stop spinning (unlike this wheel!)", category: "Dizzy Days" }
  ];

  const handleSpinResult = (excuse) => {
    setSelectedExcuse(excuse);
    setGameState('result');
  };

  const handleSpinAgain = () => {
    setGameState('spinning');
    setSelectedExcuse(null);
  };

  const handleUseThisExcuse = () => {
    setGameState('submitting');
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      
      // Auto-calculate duration
      if (updated.startDate && updated.endDate) {
        const start = new Date(updated.startDate);
        const end = new Date(updated.endDate);
        if (end >= start) {
          const daysDiff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24)) + 1;
          updated.duration = daysDiff.toString();
        }
      }
      
      return updated;
    });
  };

  const handleSubmit = async () => {
    // Prevent duplicate submissions
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      const submitData = {
        leaveType: 'Sick Leave',
        startDate: formData.startDate,
        endDate: formData.endDate,
        duration: parseFloat(formData.duration),
        reason: `${selectedExcuse.text} [Category: ${selectedExcuse.category}]`
      };

      await axios.post('/api/leaves', submitData);

      showSuccess(
        `🎮 Sick leave submitted successfully! 🏆`, 
        {
          action: {
            label: 'View Calendar',
            onClick: () => navigate('/calendar')
          }
        }
      );

      // Celebration animation
      triggerConfetti();

      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);

    } catch (error) {
      console.error('Error submitting sick leave:', error);
      setIsSubmitting(false); // Re-enable on error
      const errorMessage = error.response?.data?.error || 'Failed to submit sick leave';
      showError(errorMessage);
      setGameState('result'); // Go back to result state
    }
  };

  const triggerConfetti = () => {
    // Simple confetti effect
    const confettiCount = 50;
    const container = document.querySelector('.sick-leave-game');
    
    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.animationDelay = Math.random() * 3 + 's';
      confetti.style.backgroundColor = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#F7DC6F'][Math.floor(Math.random() * 5)];
      container.appendChild(confetti);
      
      setTimeout(() => confetti.remove(), 3000);
    }
  };

  return (
    <div className="sick-leave-game">
      {/* Gaming Header */}
      <div className="game-header">
        <div className="game-title-container">
          <h1 className="game-title">
            <span className="title-icon">🎮</span>
            Sick Leave Submission
            <span className="title-icon">🎲</span>
          </h1>
          <p className="game-subtitle">Spin the wheel for a creative sick leave reason!</p>
        </div>
      </div>

      {/* Spinning State */}
      {gameState === 'spinning' && (
        <div className="game-section spinning-section">
          <div className="spinning-card">
            <SpinWheel options={excuses} onResult={handleSpinResult} />
            
            <div className="spin-encouragement">
              <p>🎪 Hard to find Excuses? </p>
            </div>
          </div>
        </div>
      )}

      {/* Result State */}
      {gameState === 'result' && selectedExcuse && (
        <div className="game-section result-section">
          <div className="result-card">
            <div className="result-header">
              <div className="result-icon-large">{selectedExcuse.emoji}</div>
              <h2 className="result-title">You Got:</h2>
              <div className="result-category">{selectedExcuse.category}</div>
            </div>

            <div className="excuse-display">
              <p className="excuse-text">{selectedExcuse.text}</p>
            </div>

            <div className="result-actions">
              <button 
                className="game-button spin-again-button"
                onClick={handleSpinAgain}
              >
                🔄 SPIN AGAIN
              </button>
              <button 
                className="game-button use-button"
                onClick={handleUseThisExcuse}
              >
                ✅ USE THIS EXCUSE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submitting State */}
      {gameState === 'submitting' && selectedExcuse && (
        <div className="game-section submit-section">
          <div className="submit-card">
            <h2>📝 Submit Your Sick Leave</h2>
            
            <div className="selected-excuse-preview">
              <div className="excuse-preview-icon">{selectedExcuse.emoji}</div>
              <div className="excuse-preview-text">{selectedExcuse.text}</div>
            </div>

            <form className="submit-form" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="startDate" className="form-label">
                    Start Date <span className="required">*</span>
                  </label>
                  <input
                    type="date"
                    id="startDate"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleDateChange}
                    min={format(new Date(), 'yyyy-MM-dd')}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="endDate" className="form-label">
                    End Date <span className="required">*</span>
                  </label>
                  <input
                    type="date"
                    id="endDate"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleDateChange}
                    min={formData.startDate}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="duration" className="form-label">
                  Duration (days) <span className="required">*</span>
                </label>
                <input
                  type="number"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleDateChange}
                  min="0.5"
                  step="0.5"
                  required
                />
              </div>

              <div className="submit-actions">
                <button 
                  type="button"
                  className="game-button back-button"
                  onClick={() => setGameState('result')}
                  disabled={isSubmitting}
                >
                  ← BACK
                </button>
                <button 
                  type="submit"
                  className="game-button submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? '⏳ SUBMITTING...' : '🚀 SUBMIT SICK LEAVE'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Decorative Elements */}
      <div className="game-decorations">
        <div className="floating-emoji emoji-1">🎮</div>
        <div className="floating-emoji emoji-2">🎲</div>
        <div className="floating-emoji emoji-3">⭐</div>
        <div className="floating-emoji emoji-4">🏆</div>
      </div>
    </div>
  );
};

export default SickLeaveGame;
