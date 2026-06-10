import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { BookOpen, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [name, setName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && rollNo.trim()) {
      login(name, rollNo);
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      flex: 1,
      minHeight: '80vh'
    }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="glass-panel"
        style={{
          padding: '3rem',
          width: '100%',
          maxWidth: '440px',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem'
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            display: 'inline-flex', 
            padding: '1rem', 
            background: 'var(--accent-light)', 
            borderRadius: '16px', 
            color: 'var(--accent)',
            marginBottom: '1.5rem'
          }}>
            <BookOpen size={36} />
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Student Portal</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Sign in to access your 12th grade quizzes</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
              Full Name
            </label>
            <input
              type="text"
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
              Roll Number
            </label>
            <input
              type="text"
              placeholder="e.g. 12A045"
              value={rollNo}
              onChange={(e) => setRollNo(e.target.value)}
              className="input-field"
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn" 
            style={{ width: '100%', marginTop: '1rem' }}
            disabled={!name.trim() || !rollNo.trim()}
          >
            Enter Dashboard
            <ChevronRight size={18} />
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
