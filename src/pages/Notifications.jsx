import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardCheck, FileSignature, MessageCircle, Megaphone, ChevronRight, LifeBuoy, Zap } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { GlassCard } from '../components/ui';
import './Notifications.css';

const Notifications = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'action',
      category: 'Action Required',
      title: 'IT Equipment Setup',
      time: '10m ago',
      desc: 'Your hardware bundle has been delivered. Please confirm receipt and schedule your remote setup.',
      icon: ClipboardCheck,
      color: 'primary',
      primaryAction: 'Schedule Now',
      target: '/chatbot'
    },
    {
      id: 2,
      type: 'action',
      category: 'Action Required',
      title: 'Compliance Handbook',
      time: '2h ago',
      desc: 'Please review and digitally sign the Engineering Standards of Practice document.',
      icon: FileSignature,
      color: 'secondary',
      primaryAction: 'Review Document',
      target: '/task/2',
      progress: 65
    }
  ]);

  const [communityUpdates] = useState([
    {
      id: 3,
      type: 'social',
      user: 'Sarah Williams',
      action: 'welcomed you',
      msg: 'Hey Alex! So glad you joined the engineering pod. Let\'s grab a virtual coffee tomorrow?',
      tag: 'Engineering Lead • 4h ago',
      avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=200&h=200'
    },
    {
      id: 4,
      type: 'update',
      title: 'Platform Update v2.4',
      time: 'Yesterday',
      desc: 'We\'ve updated the Team Directory. You can now see project tags on every profile.',
      icon: Megaphone,
      color: 'tertiary'
    }
  ]);

  const dismissNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const filteredNotifications = notifications.filter(n => activeFilter === 'all' || n.type === activeFilter);
  const filteredCommunity = communityUpdates.filter(n => activeFilter === 'all' || n.type === activeFilter);

  return (
    <Layout title="Updates">
      <div className="notifications-page">
        {/* Modern Header */}
        <section className="updates-header-premium">
          <div className="header-text-zone">
            <h1 className="updates-title-refined">Updates</h1>
            <p className="updates-status-pills">
              <span className="status-pill active-day">Day 4</span>
              <span className="status-pill pending-count">{notifications.length} Pending</span>
            </p>
          </div>
          
          <div className="filter-scroll-container">
            <div className="filter-bar-glass">
              {['all', 'action', 'social', 'update'].map(filter => (
                <button 
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="updates-main-container">
          <div className="notifications-content-area">
            {/* Urgent Section */}
            {(activeFilter === 'all' || activeFilter === 'action') && (
              <div className="notification-section">
                <div className="section-meta-header">
                  <h2 className="section-label text-primary">Priority Actions</h2>
                  <div className="header-line"></div>
                </div>

                <AnimatePresence mode="popLayout">
                  {filteredNotifications.map((notif) => (
                    <motion.div
                      key={notif.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, x: -20 }}
                      transition={{ type: 'spring', bounce: 0.3 }}
                    >
                      <GlassCard className={`notif-card-premium ${notif.color}-edge`}>
                        <div className="card-inner-layout">
                          <div className={`notif-brand-box bg-${notif.color}-faded`}>
                            <notif.icon className={`text-${notif.color}`} size={24} />
                          </div>
                          <div className="notif-body">
                            <div className="notif-meta-row">
                              <span className="notif-category-tag">{notif.category}</span>
                              <span className="notif-timestamp">{notif.time}</span>
                            </div>
                            <h3 className="notif-title-text">{notif.title}</h3>
                            <p className="notif-desc-text">{notif.desc}</p>
                            
                            {notif.progress && (
                              <div className="notif-progress-zone">
                                <div className="progress-label">Completion Status • {notif.progress}%</div>
                                <div className="progress-track-bg">
                                  <div className={`progress-fill ${notif.color}-gradient`} style={{ width: `${notif.progress}%` }}></div>
                                </div>
                              </div>
                            )}

                            <div className="notif-footer-actions">
                              <motion.button 
                                whileTap={{ scale: 0.95 }}
                                className={`btn-action-primary ${notif.color}-gradient`}
                                onClick={() => navigate(notif.target)}
                              >
                                {notif.primaryAction}
                                <ChevronRight size={16} />
                              </motion.button>
                              <motion.button 
                                whileTap={{ scale: 0.95 }}
                                className="btn-action-dismiss"
                                onClick={() => dismissNotification(notif.id)}
                              >
                                Dismiss
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </GlassCard>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {filteredNotifications.length === 0 && activeFilter === 'action' && (
                  <div className="empty-results-glass">
                    <ClipboardCheck size={40} className="text-outline" />
                    <h3>No pending actions</h3>
                    <p>You're all caught up with your priority tasks.</p>
                  </div>
                )}
              </div>
            )}

            {/* Community & Updates Section */}
            {(activeFilter === 'all' || activeFilter === 'social' || activeFilter === 'update') && (
              <div className="notification-section">
                <div className="section-meta-header">
                  <h2 className="section-label text-tertiary">Community Insights</h2>
                  <div className="header-line"></div>
                </div>

                <div className="community-updates-grid">
                  {filteredCommunity.map(update => (
                    <motion.div 
                      key={update.id}
                      whileTap={{ scale: 0.98 }}
                      className={`community-tile-glass ${update.type === 'social' ? 'social-border' : 'update-border'}`}
                    >
                      {update.type === 'social' ? (
                        <div className="social-tile-layout">
                          <div className="social-avatar-container">
                            <img src={update.avatar} alt={update.user} className="social-pfp" />
                            <div className="social-badge"><MessageCircle size={10} /></div>
                          </div>
                          <div className="social-tile-content">
                            <div className="social-header">
                              <span className="social-name">{update.user}</span>
                              <span className="social-tagline">{update.tag}</span>
                            </div>
                            <p className="social-message">"{update.msg}"</p>
                            <motion.button 
                              whileTap={{ scale: 0.9 }}
                              className="tile-reply-btn"
                              onClick={() => navigate('/chatbot')}
                            >
                              Connect
                            </motion.button>
                          </div>
                        </div>
                      ) : (
                        <div className="simple-update-layout">
                          <div className="update-icon-circle"><Megaphone size={20} /></div>
                          <div className="update-body">
                            <div className="update-top">
                              <h4>{update.title}</h4>
                              <span className="update-time">{update.time}</span>
                            </div>
                            <p>{update.desc}</p>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* New Sidebar Design */}
          <aside className="updates-concierge-sidebar">
            <div className="sidebar-sticky-wrap">
              <GlassCard className="concierge-summary-card glass-dark">
                <div className="concierge-header">
                  <div className="pulse-dot"></div>
                  <span>Onboarding Concierge</span>
                </div>
                <h2 className="concierge-greeting">Day 4 Overview</h2>
                
                <div className="concierge-stats-grid">
                  <div className="stat-item">
                    <span className="stat-value">12</span>
                    <span className="stat-label">Tasks Done</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">72%</span>
                    <span className="stat-label">Total Progress</span>
                  </div>
                </div>

                <div className="concierge-next-step">
                  <p>Next: Complete <strong>IT Setup</strong> to unlock Day 5 modules.</p>
                </div>
                
                <motion.button 
                  whileTap={{ scale: 0.96 }}
                  className="concierge-main-btn"
                  onClick={() => navigate('/checklist')}
                >
                  View Full Roadmap
                </motion.button>
              </GlassCard>

              <div className="sidebar-help-widget glass">
                <h4>Need Assistance?</h4>
                <p>Chat with AI Assistant for instant help with company policies.</p>
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  className="help-chat-btn"
                  onClick={() => navigate('/chatbot')}
                >
                  <LifeBuoy size={18} />
                  <span>Start Chat</span>
                </motion.button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </Layout>
  );
};

export default Notifications;
