import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, MessageSquare, BookOpen, ArrowRight, Bell, Users, CheckSquare } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { PrimaryButton, GlassCard } from '../components/ui';
import './WelcomeScreen.css';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const WelcomeScreen = () => {
  const navigate = useNavigate();

  return (
    <Layout title="Home" showBack={false}>
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="welcome-screen space-y-12"
      >
        {/* Welcome Hero */}
        <motion.section variants={itemVariants} className="welcome-hero text-center pt-8">
          <motion.span 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="badge inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6"
          >
            Day 1 • Welcome Home
          </motion.span>
          <h1 className="welcome-title text-5xl font-black leading-tight mb-4">
            Welcome, <span className="text-gradient-primary">Alex!</span>
          </h1>
          <p className="welcome-desc text-on-surface-variant max-w-md mx-auto leading-relaxed mb-10">
            We're thrilled to have you join the Engineering team. Your journey at OnboardEase starts here—let's make your first week incredible.
          </p>
          
          <div className="hero-actions flex flex-col items-center gap-4">
            <PrimaryButton onClick={() => navigate('/dashboard')} className="w-full max-w-xs">
              Start Your Journey
            </PrimaryButton>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="secondary-action-button text-primary font-bold text-sm underline underline-offset-4" 
              onClick={() => navigate('/checklist')}
            >
              View Schedule
            </motion.button>
          </div>
        </motion.section>

        {/* Feature Bento Grid */}
        <section className="feature-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div variants={itemVariants}>
            <GlassCard className="feature-card h-full flex flex-col p-8 bg-white/40 shadow-xl border border-white hover:shadow-2xl transition-all">
              <Rocket className="text-primary mb-6" size={40} />
              <h3 className="text-xl font-bold mb-3">Onboarding Flow</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-8">Complete your initial setup and profile configuration in just 10 minutes.</p>
              <div className="progress-mini mt-auto">
                <div className="progress-mini-track h-2 bg-surface-container rounded-full overflow-hidden mb-2">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '15%' }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="progress-mini-bar h-full bg-primary"
                  ></motion.div>
                </div>
                <span className="progress-mini-label text-[10px] font-bold text-outline">15% Completed</span>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div variants={itemVariants}>
            <GlassCard className="feature-card h-full flex flex-col p-8 bg-white/40 shadow-xl border border-white hover:shadow-2xl transition-all">
              <MessageSquare className="text-secondary mb-6" size={40} />
              <h3 className="text-xl font-bold mb-3">Support 24/7</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-8">Your buddy, Sarah, is online and ready to answer any questions you have.</p>
              <motion.button 
                whileHover={{ x: 5 }}
                className="link-action text-secondary font-bold text-sm flex items-center gap-2 mt-auto" 
                onClick={() => navigate('/chatbot')}
              >
                Say Hi <ArrowRight size={14} />
              </motion.button>
            </GlassCard>
          </motion.div>

          <motion.div variants={itemVariants}>
            <GlassCard className="feature-card h-full flex flex-col p-8 bg-white/40 shadow-xl border border-white hover:shadow-2xl transition-all">
              <BookOpen className="text-tertiary mb-6" size={40} />
              <h3 className="text-xl font-bold mb-3">Resource Hub</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-8">Access internal tools, hardware setup guides, and team wikis instantly.</p>
              <div className="resource-icons flex gap-3 mt-auto">
                {[CheckSquare, Users, Bell].map((Icon, i) => (
                  <div key={i} className="icon-badge w-10 h-10 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center shadow-sm">
                    <Icon size={18} />
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </section>
      </motion.div>
    </Layout>
  );
};

export default WelcomeScreen;
