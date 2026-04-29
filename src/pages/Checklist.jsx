import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle, Shield, BadgeCheck, Camera, Rocket, BookOpen, Monitor, Users, Coffee, FileText, Briefcase, Code, MessageSquare, Settings, Heart } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { GlassCard } from '../components/ui';
import './Checklist.css';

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
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 }
};

const allTasks = {
  4: [
    { 
      id: '1', 
      title: 'Sync with Team Lead', 
      desc: 'Brief 15-minute intro call with your manager to align on Q3 goals.', 
      status: 'completed', 
      icon: BadgeCheck,
      color: '#8126cf'
    },
    { 
      id: '2', 
      title: 'Security & Compliance Module', 
      desc: 'Complete the 3rd chapter of the Mandatory Security Awareness training.', 
      status: 'in-progress', 
      icon: Shield,
      color: '#4a40e0',
      duration: '20 min'
    },
    { 
      id: '3', 
      title: 'Digital ID Collection', 
      desc: 'Upload a professional headshot for your company digital badge and directory.', 
      status: 'pending', 
      icon: Camera,
      color: '#006382'
    }
  ],
  5: [
    {
      id: '4',
      title: 'Dev Environment Setup',
      desc: 'Install required tools, clone the monorepo, and run the local development stack.',
      status: 'pending',
      icon: Monitor,
      color: '#4a40e0',
      duration: '45 min'
    },
    {
      id: '5',
      title: 'Codebase Walkthrough',
      desc: 'Join a guided tour of the codebase architecture with a senior engineer.',
      status: 'pending',
      icon: Code,
      color: '#8126cf',
      duration: '1 hr'
    },
    {
      id: '6',
      title: 'First Pull Request',
      desc: 'Submit a starter PR fixing a "good first issue" labeled ticket from the backlog.',
      status: 'pending',
      icon: Rocket,
      color: '#006382'
    }
  ],
  6: [
    {
      id: '7',
      title: 'Team Lunch & Culture',
      desc: 'Join the team for a casual lunch to learn about team traditions and culture.',
      status: 'pending',
      icon: Coffee,
      color: '#b45309'
    },
    {
      id: '8',
      title: 'Benefits & Perks Enrollment',
      desc: 'Review and select your health insurance plan, 401k options, and employee perks.',
      status: 'pending',
      icon: Heart,
      color: '#dc2626',
      duration: '30 min'
    },
    {
      id: '9',
      title: 'Internal Tools Training',
      desc: 'Complete guided tutorials for Jira, Confluence, and the internal deploy pipeline.',
      status: 'pending',
      icon: Settings,
      color: '#4a40e0',
      duration: '40 min'
    },
    {
      id: '10',
      title: 'Cross-Team Introduction',
      desc: 'Meet key stakeholders from Product, Design, and QA via speed introductions.',
      status: 'pending',
      icon: Users,
      color: '#8126cf'
    }
  ],
  7: [
    {
      id: '11',
      title: '1:1 with Engineering Manager',
      desc: 'Discuss your 30-60-90 day plan, growth expectations, and initial project assignment.',
      status: 'pending',
      icon: Briefcase,
      color: '#4a40e0',
      duration: '30 min'
    },
    {
      id: '12',
      title: 'Company Handbook Review',
      desc: 'Read and acknowledge the employee handbook covering policies, PTO, and remote work.',
      status: 'pending',
      icon: BookOpen,
      color: '#006382',
      duration: '25 min'
    },
    {
      id: '13',
      title: 'Feedback & Reflection',
      desc: 'Fill out the Week 1 feedback survey to help us improve the onboarding experience.',
      status: 'pending',
      icon: MessageSquare,
      color: '#8126cf',
      duration: '10 min'
    },
    {
      id: '14',
      title: 'Week 1 Celebration 🎉',
      desc: 'You made it! Join the team social to celebrate completing your first week.',
      status: 'pending',
      icon: Rocket,
      color: '#b45309'
    }
  ]
};

const progressByDay = {
  4: { percent: 64, completed: 5, total: 8 },
  5: { percent: 72, completed: 6, total: 8 },
  6: { percent: 82, completed: 7, total: 9 },
  7: { percent: 100, completed: 9, total: 9 }
};

const Checklist = () => {
  const navigate = useNavigate();
  const [activeDay, setActiveDay] = useState(4);

  const tasks = allTasks[activeDay] || [];
  const progress = progressByDay[activeDay];

  return (
    <Layout title="Checklist" showBack={true}>
      <div className="checklist-page">
        {/* Progress Hero */}
        <section className="cl-progress-hero">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="cl-hero-text"
          >
            <span className="cl-tag">Your Journey So Far</span>
            <h2 className="cl-hero-title">Almost there, <span className="dash-name-gradient">Alex!</span></h2>
          </motion.div>
          <div className="cl-progress-card">
            <div className="cl-progress-row">
              <div className="cl-progress-left">
                <span className="cl-big-num">{progress.percent}%</span>
                <span className="cl-sub-text">Complete</span>
              </div>
              <span className="cl-day-count">Day {activeDay} of 7</span>
            </div>
            <div className="cl-progress-track">
              <motion.div 
                key={activeDay}
                initial={{ width: 0 }}
                animate={{ width: `${progress.percent}%` }}
                transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                className="cl-progress-fill"
              ></motion.div>
            </div>
          </div>
        </section>

        {/* Day Selection */}
        <div className="cl-day-tabs">
          {[4, 5, 6, 7].map(day => (
            <motion.button 
              key={day} 
              whileTap={{ scale: 0.9 }}
              className={`cl-day-tab ${activeDay === day ? 'active' : ''}`}
              onClick={() => setActiveDay(day)}
            >
              Day {day}
            </motion.button>
          ))}
        </div>

        {/* Task List */}
        <div className="cl-task-section">
          <div className="cl-section-divider">
            <span className="cl-divider-label">Tasks for Day {activeDay}</span>
            <div className="cl-divider-line"></div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={activeDay}
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, x: -20 }}
              className="cl-task-list"
            >
              {tasks.map(task => (
                <motion.div 
                  key={task.id} 
                  variants={itemVariants}
                  whileTap={{ scale: 0.98 }}
                  className={`cl-task-card ${task.status === 'completed' ? 'completed' : ''}`}
                  onClick={() => navigate(`/task/${task.id}`)}
                >
                  <div className="cl-task-icon" style={{ background: `${task.color}14`, color: task.color }}>
                    <task.icon size={22} />
                  </div>
                  <div className="cl-task-body">
                    <h3 className="cl-task-title">{task.title}</h3>
                    <p className="cl-task-desc">{task.desc}</p>
                    <div className="cl-task-meta">
                      {task.status === 'completed' ? (
                        <span className="cl-badge completed">Completed</span>
                      ) : (
                        <>
                          <span className="cl-badge action">Action Required</span>
                          {task.duration && <span className="cl-time">{task.duration}</span>}
                        </>
                      )}
                    </div>
                  </div>
                  <div className="cl-task-check">
                    {task.status === 'completed' ? (
                      <CheckCircle2 size={22} color="#8126cf" />
                    ) : (
                      <Circle size={22} color="#b0a7d6" />
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
};

export default Checklist;
