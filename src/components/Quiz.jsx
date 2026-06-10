import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchQuestions, fetchSubjects, saveQuizResult } from '../api';
import { useAuth } from '../context/AuthContext';
import { ChevronRight, CheckCircle, XCircle, ArrowLeft, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Quiz = () => {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const [questions, setQuestions] = useState([]);
  const [subject, setSubject] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const [qData, sData] = await Promise.all([
          fetchQuestions(subjectId),
          fetchSubjects()
        ]);
        setQuestions(qData);
        setSubject(sData.find(s => s.id === subjectId));
      } catch (error) {
        console.error("Error loading quiz", error);
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    loadQuiz();
  }, [subjectId, navigate]);

  const handleOptionSelect = (idx) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleNext = async () => {
    if (!isAnswered) {
      // Check answer
      if (selectedOption === questions[currentIdx].correct) {
        setScore(prev => prev + 1);
      }
      setIsAnswered(true);
    } else {
      // Move to next question or finish
      if (currentIdx < questions.length - 1) {
        setCurrentIdx(prev => prev + 1);
        setSelectedOption(null);
        setIsAnswered(false);
      } else {
        // Save and finish
        const finalScore = score + (selectedOption === questions[currentIdx].correct ? 1 : 0);
        await saveQuizResult(currentUser.id, subjectId, finalScore, questions.length);
        setShowResult(true);
      }
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1 }}>
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} style={{ width: '40px', height: '40px', border: '3px solid var(--glass-border)', borderTopColor: 'var(--accent)', borderRadius: '50%' }} />
      </div>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    let message = "Good effort!";
    if (percentage >= 80) message = "Excellent work!";
    else if (percentage >= 60) message = "Well done!";

    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1 }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel"
          style={{ padding: '4rem 3rem', textAlign: 'center', maxWidth: '500px', width: '100%' }}
        >
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ 
              display: 'inline-flex', 
              padding: '1.5rem', 
              background: 'rgba(16, 185, 129, 0.1)', 
              borderRadius: '50%',
              color: 'var(--success)',
              marginBottom: '2rem'
            }}
          >
            <Trophy size={64} />
          </motion.div>
          
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>{message}</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
            You completed the {subject?.title} quiz.
          </p>

          <div style={{ 
            background: 'rgba(0,0,0,0.2)', 
            padding: '2rem', 
            borderRadius: '16px',
            marginBottom: '2.5rem'
          }}>
            <p style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1, color: subject?.color || 'var(--accent)' }}>
              {score}<span style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>/{questions.length}</span>
            </p>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Score</p>
          </div>

          <button onClick={() => navigate('/dashboard')} className="btn" style={{ width: '100%' }}>
            Back to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  const question = questions[currentIdx];
  const progress = ((currentIdx) / questions.length) * 100;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', flex: 1 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <button 
          onClick={() => navigate('/dashboard')} 
          style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem', fontFamily: 'inherit' }}
        >
          <ArrowLeft size={20} /> Exit
        </button>
        <div style={{ fontWeight: 600, color: subject?.color }}>{subject?.title} Quiz</div>
        <div style={{ fontWeight: 500, background: 'rgba(255,255,255,0.05)', padding: '6px 16px', borderRadius: '20px' }}>
          {currentIdx + 1} / {questions.length}
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ width: '100%', height: '6px', background: 'var(--glass-border)', borderRadius: '3px', overflow: 'hidden', marginBottom: '3rem' }}>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
          style={{ height: '100%', background: subject?.color || 'var(--accent)', borderRadius: '3px' }} 
        />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
        >
          <h2 style={{ fontSize: '1.75rem', fontWeight: 600, lineHeight: 1.4, marginBottom: '2.5rem' }}>
            {question.question}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
            {question.options.map((opt, idx) => {
              let bg = 'rgba(255, 255, 255, 0.03)';
              let border = '1px solid var(--glass-border)';
              let icon = null;

              if (isAnswered) {
                if (idx === question.correct) {
                  bg = 'rgba(16, 185, 129, 0.15)';
                  border = '1px solid var(--success)';
                  icon = <CheckCircle size={20} color="var(--success)" />;
                } else if (idx === selectedOption) {
                  bg = 'rgba(239, 68, 68, 0.15)';
                  border = '1px solid var(--error)';
                  icon = <XCircle size={20} color="var(--error)" />;
                }
              } else if (selectedOption === idx) {
                bg = 'rgba(255, 255, 255, 0.08)';
                border = `1px solid ${subject?.color || 'var(--accent)'}`;
              }

              return (
                <motion.button
                  key={idx}
                  whileHover={!isAnswered ? { scale: 1.01 } : {}}
                  whileTap={!isAnswered ? { scale: 0.99 } : {}}
                  onClick={() => handleOptionSelect(idx)}
                  disabled={isAnswered}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1.25rem 1.5rem',
                    background: bg,
                    border: border,
                    borderRadius: '12px',
                    color: 'var(--text-primary)',
                    fontFamily: 'inherit',
                    fontSize: '1.1rem',
                    cursor: isAnswered ? 'default' : 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ 
                      display: 'inline-flex', 
                      justifyContent: 'center', 
                      alignItems: 'center', 
                      width: '28px', 
                      height: '28px', 
                      borderRadius: '50%', 
                      background: 'rgba(255,255,255,0.1)', 
                      fontSize: '0.875rem',
                      fontWeight: 600
                    }}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    {opt}
                  </div>
                  {icon}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Footer Controls */}
      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end', paddingBottom: '2rem' }}>
        <button 
          className="btn" 
          onClick={handleNext} 
          disabled={selectedOption === null && !isAnswered}
          style={{ padding: '14px 32px' }}
        >
          {isAnswered ? (currentIdx < questions.length - 1 ? 'Next Question' : 'Finish Quiz') : 'Check Answer'}
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Quiz;
