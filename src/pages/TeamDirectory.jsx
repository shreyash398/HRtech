import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mail, MessageCircle, SlidersHorizontal, Users, ShieldCheck, MapPin } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { GlassCard } from '../components/ui';
import './TeamDirectory.css';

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
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  show: { opacity: 1, scale: 1, y: 0 }
};

const teamMembers = [
  { 
    id: 1, 
    name: 'Esther Howard', 
    role: 'Founder', 
    dept: 'Leadership',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'online',
    tag: 'Principal'
  },
  { 
    id: 2, 
    name: 'Annette Black', 
    role: 'Product Designer', 
    dept: 'Design',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'online',
    tag: 'Senior'
  },
  { 
    id: 3, 
    name: 'Arlene McCoy', 
    role: 'Engineering Lead', 
    dept: 'Engineering',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'away',
    tag: 'Lead'
  },
  { 
    id: 4, 
    name: 'Bessie Cooper', 
    role: 'Marketing', 
    dept: 'Marketing',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'online'
  },
  { 
    id: 5, 
    name: 'Guy Hawkins', 
    role: 'UX Researcher', 
    dept: 'Design',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'online'
  },
  { 
    id: 6, 
    name: 'Robert Fox', 
    role: 'Backend Dev', 
    dept: 'Engineering',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'offline'
  }
];

const TeamDirectory = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filteredMembers = teamMembers.filter(m => 
    (filter === 'All' || m.dept === filter) &&
    (m.name.toLowerCase().includes(search.toLowerCase()) || m.role.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <Layout title="Team">
      <div className="team-page">
        {/* Background Decorations */}
        <div className="team-bg-decor">
          <div className="decor-circle decor-circle-1"></div>
          <div className="decor-circle decor-circle-2"></div>
          <svg className="wave-line" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path fill="none" stroke="#4a40e0" strokeWidth="2" d="M0,160C120,192,240,256,360,256C480,256,600,192,720,160C840,128,960,64,1080,64C1200,64,1320,128,1440,160"></path>
          </svg>
        </div>

        {/* Header Section */}
        <section className="team-header">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="header-tag"
          >
            Meet the People Behind the Pixels
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="header-title"
          >
            Our Super Squad of <span className="title-underline">Creatives</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="team-search-container"
          >
            <div className="team-search-box">
              <Search className="search-icon" size={20} />
              <input 
                type="text" 
                placeholder="Search people, roles, or skills..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </motion.div>
        </section>

        {/* Squad Layout */}
        <div className="squad-grid">
          {filteredMembers.map((member, index) => (
            <motion.div 
              key={member.id}
              initial={{ opacity: 0, y: 30, rotate: index % 2 === 0 ? -5 : 5 }}
              animate={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -3 : 3 }}
              whileTap={{ scale: 0.95, rotate: 0 }}
              transition={{ delay: index * 0.1 }}
              className="squad-card"
              onClick={() => navigate('/chatbot')}
            >
              <div className="squad-avatar">
                <img src={member.avatar} alt={member.name} />
              </div>
              <h3 className="squad-name">{member.name}</h3>
              <p className="squad-role">{member.dept} • {member.role}</p>
            </motion.div>
          ))}

        </div>
      </div>
    </Layout>
  );
};

export default TeamDirectory;
