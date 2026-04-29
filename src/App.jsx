import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import SplashScreen from './pages/SplashScreen';
import LoginSignup from './pages/LoginSignup';
import WelcomeScreen from './pages/WelcomeScreen';
import Dashboard from './pages/Dashboard';
import Checklist from './pages/Checklist';
import TaskDetail from './pages/TaskDetail';
import TeamDirectory from './pages/TeamDirectory';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
import Chatbot from './pages/Chatbot';
import FAQs from './pages/FAQs';
import AdminPanel from './pages/AdminPanel';
import './styles/design-system.css';
import './index.css';

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<LoginSignup />} />
        <Route path="/welcome" element={<WelcomeScreen />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/checklist" element={<Checklist />} />
        <Route path="/task/:id" element={<TaskDetail />} />
        <Route path="/team" element={<TeamDirectory />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

export default App;
