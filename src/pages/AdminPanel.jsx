import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardCheck, HelpCircle, ArrowRight, Plus, ScrollText, Terminal, Search, Edit3, MessageSquare, ChevronRight } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { GlassCard } from '../components/ui';
import './AdminPanel.css';

const AdminPanel = () => {
  const navigate = useNavigate();

  return (
    <Layout title="Admin Panel">
      <div className="admin-page">
        {/* Header */}
        <header className="admin-header">
          <h1 className="title-bold">Admin Panel</h1>
          <p className="subtitle">Central hub for managing onboarding journeys and internal knowledge bases.</p>
        </header>

        {/* Stats Grid */}
        <div className="stats-grid-bento">
          <GlassCard className="stat-card">
            <ClipboardCheck size={32} className="text-primary" />
            <div className="stat-value">142</div>
            <div className="stat-label">Active Tasks</div>
          </GlassCard>
          <GlassCard className="stat-card">
            <HelpCircle size={32} className="text-secondary" />
            <div className="stat-value">89</div>
            <div className="stat-label">FAQ Items</div>
          </GlassCard>
        </div>

        {/* Task Management */}
        <section className="admin-section">
          <div className="section-header-row">
            <h2>Onboarding Tasks</h2>
            <button className="view-link">View All <ArrowRight size={14} /></button>
          </div>

          <div className="quick-add-bar primary-bg-light">
            <div className="bar-text">
              <p className="font-bold text-primary">New Task Template</p>
              <p className="tiny-text">Streamline your onboarding flow</p>
            </div>
            <button className="add-btn primary-gradient shadow-primary">
              <Plus size={24} />
            </button>
          </div>

          <div className="admin-list">
            <div className="admin-list-item glass">
              <div className="item-icon-box bg-tertiary-light text-tertiary">
                <ScrollText size={24} />
              </div>
              <div className="item-content">
                <div className="item-top">
                  <h3>NDA Signing Process</h3>
                  <button className="more-btn">...</button>
                </div>
                <p>Mandatory legal document for all new engineering hires.</p>
                <div className="item-footer">
                  <span className="mini-tag">Required</span>
                  <span className="mini-date">Updated 2d ago</span>
                </div>
              </div>
            </div>

            <div className="admin-list-item glass">
              <div className="item-icon-box bg-secondary-light text-secondary">
                <Terminal size={24} />
              </div>
              <div className="item-content">
                <div className="item-top">
                  <h3>Dev Environment Setup</h3>
                  <button className="more-btn">...</button>
                </div>
                <p>Automated script for Docker and SDK installation.</p>
                <div className="item-footer">
                  <span className="mini-tag">Engineering</span>
                  <span className="mini-date">Updated 5h ago</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Management */}
        <section className="admin-section">
          <div className="section-header-row">
            <h2>FAQ Database</h2>
            <span className="new-count-pill tertiary-bg-light text-tertiary">8 New Queries</span>
          </div>

          <GlassCard className="kb-manage-card">
            <div className="kb-search">
              <Search className="search-icon-kb" size={18} />
              <input type="text" placeholder="Search knowledge base..." />
            </div>
            
            <div className="kb-actions">
              <button className="kb-action-item">
                <div className="left">
                  <Edit3 size={18} className="text-primary" />
                  <span>Edit Benefits FAQ</span>
                </div>
                <ChevronRight size={16} />
              </button>
              <button className="kb-action-item">
                <div className="left">
                  <MessageSquare size={18} className="text-primary" />
                  <span>Unanswered Questions</span>
                </div>
                <ChevronRight size={16} />
              </button>
            </div>
          </GlassCard>
        </section>
      </div>
    </Layout>
  );
};

export default AdminPanel;
