import React from 'react';
import { motion } from 'framer-motion';
import './ui.css';

export const PrimaryButton = ({ children, onClick, type = 'button', className = '' }) => (
  <motion.button
    whileTap={{ scale: 0.98 }}
    whileHover={{ scale: 1.02, boxShadow: '0 10px 25px -5px rgba(74, 64, 224, 0.3)' }}
    transition={{ type: 'spring', stiffness: 400, damping: 10 }}
    className={`primary-button primary-gradient text-white font-bold py-4 px-8 rounded-full shadow-lg ${className}`}
    onClick={onClick}
    type={type}
  >
    {children}
  </motion.button>
);

export const InputField = ({ label, icon: Icon, type = 'text', placeholder, id, value, onChange, labelAction }) => (
  <div className="input-field-container group mb-5">
    {(label || labelAction) && (
      <div className="flex justify-between items-center mb-2 px-1">
        {label && <label htmlFor={id} className="input-label block font-bold text-xs text-on-surface-variant uppercase tracking-wider mb-0">{label}</label>}
        {labelAction}
      </div>
    )}
    <div className="input-wrapper relative">
      {Icon && <Icon className="input-icon absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors" size={20} />}
      <input
        id={id}
        type={type}
        style={{ paddingLeft: Icon ? '3.5rem' : '1.5rem' }}
        className="input-element w-full bg-white/60 border border-outline-variant focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-2xl py-4 pr-4 transition-all outline-none"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  </div>
);

export const GlassCard = ({ children, className = '', animate = true }) => {
  const Card = animate ? motion.div : 'div';
  return (
    <Card 
      initial={animate ? { opacity: 0, y: 20 } : undefined}
      whileInView={animate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`glass-card glass p-6 rounded-3xl border border-white/40 shadow-xl ${className}`}
    >
      {children}
    </Card>
  );
};
