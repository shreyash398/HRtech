import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ChevronRight, Users, Sparkles, ListChecks, Clock, Zap } from 'lucide-react';
import Layout from '../components/layout/Layout';
import './Dashboard.css';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const Dashboard = () => {
  const navigate = useNavigate();

  const todayTasks = [
    { id: 1, title: 'Meet your Mentor: Sarah Chen', time: '10:00 AM', icon: Users, color: '#4a40e0' },
    { id: 2, title: 'Complete Security Training', time: 'Due EOD', icon: Zap, color: '#8126cf' },
    { id: 3, title: 'Initial Dev Environment Setup', time: '45m left', icon: Clock, color: '#006382' },
  ];

  return (
    <Layout title="Dashboard" showBack={false}>
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="dashboard"
      >
        {/* Welcome Header */}
        <motion.section variants={itemVariants} className="dash-welcome">
          <div className="dash-welcome-tag">Internal Onboarding</div>
          <h1 className="dash-welcome-title">
            Good Morning,<br /><span className="dash-name-gradient">Alex Rivers</span>
          </h1>
          <div className="dash-status-pill">
            <span className="dash-status-dot"></span>
            <span className="dash-status-text">Engineering Squad • Day 4</span>
          </div>
        </motion.section>

        {/* Progress Card */}
        <motion.section variants={itemVariants}>
          <div className="dash-progress-card">
            <div className="dash-progress-glow"></div>
            <div className="dash-progress-glow-2"></div>
            <div className="dash-progress-inner">
              <div className="dash-progress-header">
                <div>
                  <h3 className="dash-progress-title">Onboarding Milestone</h3>
                  <p className="dash-progress-sub">You're ahead of 85% of new joins 🚀</p>
                </div>
                <div className="dash-progress-percent">65<span>%</span></div>
              </div>
              
              <div className="dash-progress-track">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '65%' }}
                  transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                  className="dash-progress-fill"
                ></motion.div>
              </div>

              <div className="dash-milestone-row">
                {[1, 2, 3, 4, 5].map(day => (
                  <div key={day} className={`dash-milestone ${day < 4 ? 'complete' : day === 4 ? 'active' : 'pending'}`}>
                    <div className="dash-milestone-circle">
                      {day < 4 ? <Check size={12} strokeWidth={3} /> : <span>{day}</span>}
                    </div>
                    <span className="dash-milestone-label">Day {day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Today's Focus */}
        <motion.section variants={itemVariants}>
          <div className="dash-focus-card">
            <div className="dash-focus-header">
              <h3 className="dash-focus-title">Today's Focus</h3>
              <span className="dash-focus-badge">3 Tasks</span>
            </div>
            <div className="dash-focus-list">
              {todayTasks.map((task, i) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="dash-focus-item"
                  onClick={() => navigate(`/task/${task.id}`)}
                >
                  <div className="dash-focus-icon" style={{ background: `${task.color}14`, color: task.color }}>
                    <task.icon size={18} />
                  </div>
                  <div className="dash-focus-content">
                    <div className="dash-focus-item-title">{task.title}</div>
                    <div className="dash-focus-item-time">{task.time}</div>
                  </div>
                  <ChevronRight size={16} className="dash-focus-chevron" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Quick Action Tiles */}
        <div className="dash-actions-row">
          <motion.div 
            variants={itemVariants} 
            whileTap={{ scale: 0.95 }}
            className="dash-action-tile" 
            onClick={() => navigate('/checklist')}
          >
            <div className="dash-action-icon" style={{ background: 'rgba(129, 38, 207, 0.1)', color: '#8126cf' }}>
              <ListChecks size={24} />
            </div>
            <div className="dash-action-label">Mission List</div>
            <div className="dash-action-arrow"><ChevronRight size={14} /></div>
          </motion.div>

          <motion.div 
            variants={itemVariants} 
            whileTap={{ scale: 0.95 }}
            className="dash-action-tile" 
            onClick={() => navigate('/team')}
          >
            <div className="dash-action-icon" style={{ background: 'rgba(74, 64, 224, 0.1)', color: '#4a40e0' }}>
              <Users size={24} />
            </div>
            <div className="dash-action-label">The Squad</div>
            <div className="dash-action-arrow"><ChevronRight size={14} /></div>
          </motion.div>
        </div>

        {/* AI Concierge Banner */}
        <motion.section variants={itemVariants}>
          <div className="dash-concierge-container">
            <motion.div 
              whileTap={{ scale: 0.98 }}
              className="dash-concierge" 
              onClick={() => navigate('/chatbot')}
            >
              <div className="dash-concierge-orb"></div>
              <div className="dash-concierge-orb-2"></div>
              <div className="dash-concierge-content">
                <div className="dash-concierge-icon-wrap">
                  <Sparkles size={20} />
                </div>
                <div className="dash-concierge-text">
                  <h3>Need a hand?</h3>
                  <p>Ask Easey AI Concierge</p>
                </div>
                <div className="dash-concierge-btn">
                  <ChevronRight size={20} />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

      </motion.div>
    </Layout>
  );
};

export default Dashboard;
