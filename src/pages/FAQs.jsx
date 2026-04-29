import React, { useState } from 'react';
import { Search, ChevronDown, CreditCard, Key, ShieldCheck, Heart, FileText, Laptop, Calendar } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { GlassCard, PrimaryButton } from '../components/ui';
import './FAQs.css';

const faqs = [
  {
    id: 1,
    question: 'When is the first payday?',
    answer: 'Payroll is processed bi-weekly on Fridays. If your start date falls within a pay period, you will receive your first direct deposit on the following Friday. Please ensure your banking details are updated in the HR portal by your second day.',
    icon: CreditCard,
    color: 'secondary'
  },
  {
    id: 2,
    question: 'How do I set up my VPN?',
    answer: 'Our Global VPN requires Okta authentication. Follow the IT onboarding guide sent to your personal email to download the client. Reach out to the Slack channel #it-support if you encounter 403 errors.',
    icon: Key,
    color: 'tertiary'
  },
  {
    id: 3,
    question: 'What health benefits are available?',
    answer: 'OnboardEase offers comprehensive medical, dental, and vision coverage starting from Day 1. You have 30 days from your start date to select your plan via the "Benefits" tab in your profile.',
    icon: Heart,
    color: 'primary'
  },
  {
    id: 4,
    question: 'What is the remote work policy?',
    answer: 'We operate on a "Flex-First" model. Teams typically coordinate 2 days in the office for collaborative sessions, with the remaining 3 days being flexible. Consult your manager for your specific team\'s rhythm.',
    icon: ShieldCheck,
    color: 'error'
  }
];

const FAQs = () => {
  const [openId, setOpenId] = useState(1);
  const [search, setSearch] = useState('');

  return (
    <Layout title="FAQs">
      <div className="faqs-page">
        {/* Hero Area */}
        <section className="faq-hero">
          <h2 className="title-bold">How can we <br /><span className="text-primary">help you today?</span></h2>
          <p className="subtitle">Everything you need to know about starting your journey at OnboardEase.</p>
          
          <div className="search-bar-container">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search for IT setup, HR benefits..." 
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </section>

        {/* Categories */}
        <div className="filter-pills">
          <button className="pill active">All Topics</button>
          <button className="pill">HR & Benefits</button>
          <button className="pill">IT & Security</button>
          <button className="pill">Policies</button>
        </div>

        {/* FAQ Grid */}
        <div className="faq-grid">
          <div className="faq-list-main">
            {faqs.map(faq => (
              <div 
                key={faq.id} 
                className={`faq-item-card ${openId === faq.id ? 'open' : ''}`}
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
              >
                <div className="faq-question-row">
                  <div className={`faq-icon-box bg-${faq.color}-light text-${faq.color}`}>
                    <faq.icon size={20} />
                  </div>
                  <h3>{faq.question}</h3>
                  <ChevronDown className="chevron-toggle" size={20} />
                </div>
                {openId === faq.id && (
                  <div className="faq-answer-row fade-in">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <aside className="faq-sidebar">
            <div className="support-cta primary-gradient">
              <h3>Need more help?</h3>
              <p>Our support concierge is available 24/7 to guide you.</p>
              <button className="contact-btn">Contact Support</button>
            </div>

            <div className="resources-box glass">
              <h4>Quick Resources</h4>
              <ul className="resource-links">
                <li><FileText size={16} className="text-primary" /> Employee Handbook</li>
                <li><Laptop size={16} className="text-primary" /> IT Equipment Request</li>
                <li><Calendar size={16} className="text-primary" /> Holiday Calendar</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </Layout>
  );
};

export default FAQs;
