import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Edit3, CheckCircle, FileUp, ChevronRight, User, Lock, Palette, LogOut } from 'lucide-react';
import Layout from '../components/layout/Layout';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();

  const handleAction = (label, target) => {
    console.log(`${label} clicked`);
    if (target) {
      navigate(target);
    } else if (label === 'Logout') {
      navigate('/login');
    } else {
      // Mock feedback for unimplemented features
      console.log(`${label} - coming soon`);
    }
  };

  return (
    <Layout title="Profile">
      <div className="pf-page">
        {/* Profile Hero */}
        <section className="pf-hero">
          <div className="pf-hero-glow"></div>
          <div className="pf-avatar-wrap">
            <div className="pf-avatar-ring"></div>
            <img 
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200" 
              alt="Alex Rivers" 
              className="pf-avatar-img"
            />
            <motion.button 
              whileTap={{ scale: 0.9 }}
              className="pf-edit-btn" 
              onClick={() => handleAction('Edit Profile Picture')}
            >
              <Edit3 size={12} />
            </motion.button>
          </div>
          <h1 className="pf-name">Alex Rivers</h1>
          <div className="pf-tags">
            <span className="pf-tag primary">New Joiner</span>
            <span className="pf-tag muted">Engineering</span>
            <span className="pf-tag accent">Day 4 of 7</span>
          </div>
          <p className="pf-bio">Building the future of fluid interfaces. Completing technical stack orientation and meeting the infra team.</p>
        </section>

        {/* Documents Section */}
        <section className="pf-section">
          <div className="pf-section-header">
            <h3 className="pf-section-title">Required Documents</h3>
            <span className="pf-count-badge">3 / 5</span>
          </div>
          <div className="pf-docs-list">
            <motion.div 
              whileTap={{ scale: 0.98 }}
              className="pf-doc-item done" 
              onClick={() => handleAction('Identity Proof', '/task/1')}
            >
              <div className="pf-doc-icon done"><CheckCircle size={18} /></div>
              <div className="pf-doc-info">
                <span className="pf-doc-name">Identity Proof</span>
                <span className="pf-doc-status">Verified Monday</span>
              </div>
              <ChevronRight size={16} className="pf-doc-arrow" />
            </motion.div>
            <motion.div 
              whileTap={{ scale: 0.98 }}
              className="pf-doc-item done" 
              onClick={() => handleAction('Offer Letter', '/task/1')}
            >
              <div className="pf-doc-icon done"><CheckCircle size={18} /></div>
              <div className="pf-doc-info">
                <span className="pf-doc-name">Offer Letter</span>
                <span className="pf-doc-status">Signed & Stored</span>
              </div>
              <ChevronRight size={16} className="pf-doc-arrow" />
            </motion.div>
            <motion.div 
              whileTap={{ scale: 0.98 }}
              className="pf-doc-item pending" 
              onClick={() => handleAction('Tax Information', '/task/2')}
            >
              <div className="pf-doc-icon pending"><FileUp size={18} /></div>
              <div className="pf-doc-info">
                <span className="pf-doc-name">Tax Information</span>
                <span className="pf-doc-status action">Action Required</span>
              </div>
              <ChevronRight size={16} className="pf-doc-arrow" />
            </motion.div>
            <motion.div 
              whileTap={{ scale: 0.98 }}
              className="pf-doc-item pending" 
              onClick={() => handleAction('NDA Agreement', '/task/3')}
            >
              <div className="pf-doc-icon pending"><FileUp size={18} /></div>
              <div className="pf-doc-info">
                <span className="pf-doc-name">NDA Agreement</span>
                <span className="pf-doc-status">Pending Review</span>
              </div>
              <ChevronRight size={16} className="pf-doc-arrow" />
            </motion.div>
          </div>
        </section>

        {/* Completion Card */}
        <section className="pf-completion">
          <div className="pf-completion-orb"></div>
          <div className="pf-completion-inner">
            <div className="pf-completion-left">
              <h3>Profile Completion</h3>
              <p>Almost there! Finish your setup to get started.</p>
            </div>
            <div className="pf-circle-wrap">
              <svg viewBox="0 0 100 100">
                <circle className="pf-circle-bg" cx="50" cy="50" r="42" />
                <circle className="pf-circle-fill" cx="50" cy="50" r="42" style={{ strokeDashoffset: 'calc(264 - (264 * 65) / 100)' }} />
              </svg>
              <div className="pf-circle-num">65%</div>
            </div>
          </div>
          <motion.button 
            whileTap={{ scale: 0.96 }}
            className="pf-finish-btn" 
            onClick={() => handleAction('Finish Setup', '/checklist')}
          >
            Finish Setup
          </motion.button>
        </section>

        {/* Account Settings */}
        <section className="pf-section">
          <h3 className="pf-section-title">Account Settings</h3>
          <div className="pf-settings-panel">
            <motion.button 
              whileTap={{ backgroundColor: 'rgba(74, 64, 224, 0.05)' }}
              className="pf-setting-row" 
              onClick={() => handleAction('Personal Information')}
            >
              <div className="pf-setting-icon"><User size={18} /></div>
              <div className="pf-setting-text">
                <span className="pf-setting-main">Personal Information</span>
                <span className="pf-setting-sub">Update contact details</span>
              </div>
              <ChevronRight size={16} className="pf-setting-arrow" />
            </motion.button>
            <motion.button 
              whileTap={{ backgroundColor: 'rgba(74, 64, 224, 0.05)' }}
              className="pf-setting-row" 
              onClick={() => handleAction('Security & Password')}
            >
              <div className="pf-setting-icon"><Lock size={18} /></div>
              <div className="pf-setting-text">
                <span className="pf-setting-main">Security & Password</span>
                <span className="pf-setting-sub">Manage credentials & 2FA</span>
              </div>
              <ChevronRight size={16} className="pf-setting-arrow" />
            </motion.button>
            <motion.button 
              whileTap={{ backgroundColor: 'rgba(74, 64, 224, 0.05)' }}
              className="pf-setting-row" 
              onClick={() => handleAction('Preferences')}
            >
              <div className="pf-setting-icon"><Palette size={18} /></div>
              <div className="pf-setting-text">
                <span className="pf-setting-main">Preferences</span>
                <span className="pf-setting-sub">Theme & notifications</span>
              </div>
              <ChevronRight size={16} className="pf-setting-arrow" />
            </motion.button>
            <motion.button 
              whileTap={{ backgroundColor: 'rgba(180, 19, 64, 0.05)' }}
              className="pf-setting-row logout" 
              onClick={() => handleAction('Logout')}
            >
              <div className="pf-setting-icon logout"><LogOut size={18} /></div>
              <div className="pf-setting-text">
                <span className="pf-setting-main">Logout</span>
                <span className="pf-setting-sub">Securely sign out</span>
              </div>
              <ChevronRight size={16} className="pf-setting-arrow" />
            </motion.button>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Profile;
