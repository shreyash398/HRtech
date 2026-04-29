import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Smartphone } from 'lucide-react';
import { PrimaryButton, InputField, GlassCard } from '../components/ui';
import './LoginSignup.css';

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
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0 }
};

const LoginSignup = () => {
  const navigate = useNavigate();

  const handleSignIn = (e) => {
    e.preventDefault();
    navigate('/welcome');
  };

  return (
    <div className="login-signup bg-background min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden relative">
      {/* Background Blobs */}
      <div className="blob blob-1 absolute w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -top-64 -left-64"></div>
      <div className="blob blob-2 absolute w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] -bottom-48 -right-48"></div>
      
      <motion.main 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="auth-main z-10 w-full max-w-sm"
      >
        <motion.header variants={itemVariants} className="auth-header text-center mb-8">
          <h1 className="brand-title text-3xl font-black text-primary tracking-tighter">OnboardEase</h1>
        </motion.header>

        <GlassCard className="auth-card bg-white/40 shadow-2xl border border-white">
          <motion.div variants={itemVariants} className="card-header mb-8 text-center">
            <h2 className="text-2xl font-black text-on-surface">Welcome Back</h2>
            <p className="text-sm text-on-surface-variant font-medium mt-2">Please sign in to continue your journey.</p>
          </motion.div>

          <form className="auth-form" onSubmit={handleSignIn}>
            <motion.div variants={itemVariants}>
              <InputField 
                label="Work Email" 
                icon={Mail} 
                id="email" 
                placeholder="alex.rivers@company.com" 
                type="email" 
              />
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <InputField 
                label="Password" 
                icon={Lock} 
                id="password" 
                placeholder="••••••••" 
                type="password"
                labelAction={
                  <button type="button" className="text-[10px] font-black uppercase text-primary tracking-widest hover:opacity-70 transition-opacity">
                    Forgot?
                  </button>
                }
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <PrimaryButton type="submit" className="w-full mt-4">
                Sign In
              </PrimaryButton>
            </motion.div>
          </form>

          <motion.div variants={itemVariants} className="divider flex items-center gap-4 my-8">
            <div className="h-[1px] flex-1 bg-outline-variant"></div>
            <span className="divider-text text-[10px] font-black text-outline uppercase tracking-widest">or enter with</span>
            <div className="h-[1px] flex-1 bg-outline-variant"></div>
          </motion.div>

          <div className="social-auth grid grid-cols-2 gap-4">
            <motion.button 
              variants={itemVariants}
              whileTap={{ scale: 0.95 }}
              className="social-button flex items-center justify-center gap-3 bg-white/50 border border-white py-3 rounded-2xl shadow-sm hover:shadow-md transition-all text-xs font-bold"
            >
              <Smartphone size={20} className="text-on-surface-variant" />
              <span>OTP</span>
            </motion.button>
            <motion.button 
              variants={itemVariants}
              whileTap={{ scale: 0.95 }}
              className="social-button flex items-center justify-center gap-3 bg-white/50 border border-white py-3 rounded-2xl shadow-sm hover:shadow-md transition-all text-xs font-bold"
            >
              <img 
                src="https://www.google.com/images/branding/googleg/1x/googleg_standard_color_128dp.png" 
                alt="Google" 
                style={{ width: '20px', height: '20px', objectFit: 'contain' }}
              />
              <span>Google</span>
            </motion.button>
          </div>

          <motion.div variants={itemVariants} className="create-account text-center mt-10">
            <p className="text-xs text-on-surface-variant font-medium">
              New hire without an account? <br />
              <button className="create-link text-primary font-black mt-1 uppercase tracking-widest text-[10px]">Create Access</button>
            </p>
          </motion.div>
        </GlassCard>

        <motion.footer variants={itemVariants} className="auth-footer mt-12 flex flex-col items-center gap-6">
          <div className="footer-links flex gap-4 text-[10px] font-black uppercase tracking-widest text-outline">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-primary transition-colors">Support</a>
          </div>
          <div className="system-status flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-2 rounded-full border border-emerald-100 shadow-sm">
            <div className="status-dot w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-widest">Optimal Performance</span>
          </div>
        </motion.footer>
      </motion.main>
    </div>
  );
};

export default LoginSignup;
