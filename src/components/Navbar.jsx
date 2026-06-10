import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, GraduationCap, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { currentUser, logout } = useAuth();

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      style={{
        padding: '1rem 2rem',
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--glass-border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ padding: '8px', background: 'var(--accent-light)', borderRadius: '8px', color: 'var(--accent)' }}>
          <GraduationCap size={24} />
        </div>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }} className="gradient-text">
          EduQuiz 12th
        </h1>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <User size={18} />
          <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{currentUser?.name}</span>
          <span style={{ fontSize: '0.875rem' }}>({currentUser?.rollNo})</span>
        </div>
        
        <button 
          onClick={logout}
          className="btn btn-secondary"
          style={{ padding: '8px 16px', fontSize: '0.875rem' }}
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
