import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchSubjects, fetchStudentResults } from '../api';
import { Play, Trophy, Clock, CheckCircle2, Atom, FlaskConical, Calculator } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  Atom: <Atom size={24} />,
  FlaskConical: <FlaskConical size={24} />,
  Calculator: <Calculator size={24} />
};

const Dashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [subs, res] = await Promise.all([
          fetchSubjects(),
          fetchStudentResults(currentUser.id)
        ]);
        setSubjects(subs);
        setResults(res);
      } catch (error) {
        console.error("Failed to load data", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [currentUser]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1, minHeight: '60vh' }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          style={{ width: '40px', height: '40px', border: '3px solid var(--glass-border)', borderTopColor: 'var(--accent)', borderRadius: '50%' }}
        />
      </div>
    );
  }

  const getBestScore = (subjectId) => {
    const subjectResults = results.filter(r => r.subjectId === subjectId);
    if (subjectResults.length === 0) return null;
    return Math.max(...subjectResults.map(r => r.score));
  };

  const totalScore = results.reduce((acc, curr) => acc + curr.score, 0);
  const totalPossible = results.reduce((acc, curr) => acc + curr.total, 0);
  const accuracy = totalPossible ? Math.round((totalScore / totalPossible) * 100) : 0;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}
    >
      <motion.div variants={itemVariants} style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Welcome back, {currentUser.name.split(' ')[0]}!</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Ready to conquer your 12th grade syllabus?</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '1.5rem',
        marginBottom: '4rem'
      }}>
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', color: 'var(--success)' }}>
            <CheckCircle2 size={32} />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500 }}>Quizzes Completed</p>
            <p style={{ fontSize: '1.75rem', fontWeight: 700 }}>{results.length}</p>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', color: 'var(--accent)' }}>
            <Trophy size={32} />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500 }}>Overall Accuracy</p>
            <p style={{ fontSize: '1.75rem', fontWeight: 700 }}>{accuracy}%</p>
          </div>
        </div>
      </motion.div>

      <motion.h2 variants={itemVariants} style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 600 }}>Available Subjects</motion.h2>
      
      {/* Subjects Grid */}
      <motion.div variants={containerVariants} style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
        gap: '2rem' 
      }}>
        {subjects.map(subject => {
          const bestScore = getBestScore(subject.id);
          
          return (
            <motion.div 
              key={subject.id} 
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="glass-panel" 
              style={{ 
                padding: '2rem',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Decorative background glow */}
              <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                width: '200px',
                height: '200px',
                background: subject.color,
                filter: 'blur(80px)',
                opacity: 0.15,
                borderRadius: '50%',
                zIndex: 0
              }} />

              <div style={{ position: 'relative', zIndex: 1, flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  <div style={{ 
                    padding: '12px', 
                    background: `${subject.color}15`, 
                    color: subject.color, 
                    borderRadius: '12px' 
                  }}>
                    {iconMap[subject.icon]}
                  </div>
                  {bestScore !== null && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '20px', fontSize: '0.875rem' }}>
                      <Trophy size={14} color="var(--success)" />
                      <span>Best: {bestScore}/{subject.totalQuestions}</span>
                    </div>
                  )}
                </div>

                <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>{subject.title}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                  Test your knowledge in 12th grade {subject.title.toLowerCase()}.
                </p>
              </div>

              <button 
                onClick={() => navigate(`/quiz/${subject.id}`)}
                className="btn" 
                style={{ 
                  width: '100%', 
                  position: 'relative', 
                  zIndex: 1,
                  background: subject.color,
                  boxShadow: `0 4px 14px ${subject.color}40`
                }}
              >
                Start Quiz
                <Play size={16} fill="currentColor" />
              </button>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
