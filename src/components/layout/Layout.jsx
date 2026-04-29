import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, ClipboardCheck, User, Bell, MessageSquareQuote } from 'lucide-react';
import './Layout.css';

const pageVariants = {
  initial: {
    opacity: 0,
    x: 20,
  },
  in: {
    opacity: 1,
    x: 0,
  },
  out: {
    opacity: 0,
    x: -20,
  },
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.4,
};

const BottomNavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: 'Home', path: '/dashboard' },
    { icon: Users, label: 'Team', path: '/team' },
    { icon: ClipboardCheck, label: 'Tasks', path: '/checklist' },
    { icon: MessageSquareQuote, label: 'AI Chat', path: '/chatbot' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="bottom-nav glass">
      {navItems.map((item) => (
        <motion.button
          key={item.path}
          whileTap={{ scale: 0.9 }}
          className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          onClick={() => navigate(item.path)}
        >
          <item.icon size={24} />
          <span>{item.label}</span>
        </motion.button>
      ))}
    </nav>
  );
};

const TopAppBar = ({ title, showBack = true }) => {
  const navigate = useNavigate();

  return (
    <header className="top-app-bar glass">
      <div className="header-left">
        {showBack && (
          <motion.button 
            whileTap={{ scale: 0.8 }}
            onClick={() => navigate(-1)} 
            className="back-button"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </motion.button>
        )}
      </div>
      <h1 className="header-title">{title}</h1>
      <div className="header-right">
        <motion.button 
          whileTap={{ scale: 0.8 }}
          onClick={() => navigate('/notifications')} 
          className="action-button"
          style={{ position: 'relative' }}
        >
          <Bell size={24} />
          <span className="notification-dot"></span>
        </motion.button>
      </div>
    </header>
  );
};

const Layout = ({ children, title, showBack, hideNav = false }) => {
  const location = useLocation();

  return (
    <div className="app-container">
      {!hideNav && <TopAppBar title={title} showBack={showBack} />}
      <motion.main 
        key={location.pathname}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        className={`main-content ${hideNav ? 'no-nav' : ''}`}
      >
        {children}
      </motion.main>
      {!hideNav && <BottomNavBar />}
    </div>
  );
};

export default Layout;
