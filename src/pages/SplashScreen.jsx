import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import LottiePlayer from '../components/ui/LottiePlayer';
import './SplashScreen.css';

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 4000); // Slightly longer for the Lottie

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-screen splash-gradient min-h-screen flex flex-col items-center justify-center p-6 bg-background overflow-hidden relative">
      <div className="orb orb-1 absolute w-96 h-96 bg-primary/20 rounded-full blur-[100px] -top-20 -left-20"></div>
      <div className="orb orb-2 absolute w-80 h-80 bg-secondary/10 rounded-full blur-[80px] -bottom-20 -right-20"></div>

      <main className="splash-main z-10 flex flex-col items-center">
        <motion.div 
          className="identity-cluster flex flex-col items-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Animated Lottie Logo */}
          <LottiePlayer 
            url="https://assets9.lottiefiles.com/packages/lf20_m6cu9scf.json"
            width={320}
            height={320}
            className="mb-8"
          />

          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="brand-name text-5xl font-black text-primary tracking-tighter mb-2"
          >
            OnboardEase
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="brand-tagline text-lg font-bold text-on-surface-variant/70 uppercase tracking-widest text-sm"
          >
            Your journey starts here
          </motion.p>

          {/* Progress Indicator */}
          <div className="progress-container w-64 mt-12 bg-surface-container h-2 rounded-full overflow-hidden">
            <motion.div 
              className="progress-bar primary-gradient h-full"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 3.5, ease: "easeInOut" }}
            />
          </div>
          <p className="progress-label text-[10px] font-black uppercase text-outline mt-4 tracking-tighter">Setting up your concierge</p>
        </motion.div>
      </main>

      <footer className="splash-footer absolute bottom-12 flex flex-col items-center gap-4">
        <div className="trust-badge flex items-center gap-2 bg-white/40 px-4 py-2 rounded-full border border-white/40 shadow-sm">
          <ShieldCheck size={14} className="text-emerald-500" />
          <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Enterprise Secured Experience</span>
        </div>
      </footer>
    </div>
  );
};

export default SplashScreen;
