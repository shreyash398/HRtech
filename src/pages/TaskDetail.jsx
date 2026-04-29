import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Terminal, FileText, ExternalLink, CheckCircle, AlertCircle, BookOpen, Shield, Camera, Monitor, Code, Rocket, Coffee, Heart, Settings, Users, Briefcase, MessageSquare, BadgeCheck } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { GlassCard, PrimaryButton } from '../components/ui';
import './TaskDetail.css';

const taskDatabase = {
  // Day 4
  '1': {
    step: 'Step 1 of 3 • Day 4',
    title: 'Sync with Team Lead',
    intro: 'A brief 15-minute intro call with your engineering manager to align on Q3 priorities and set expectations for your first sprint.',
    icon: BadgeCheck,
    status: 'Completed',
    statusColor: '#8126cf',
    est: '15 min',
    elapsed: '15 min',
    progress: 100,
    steps: [
      { title: 'Join the Google Meet', desc: 'Link is pinned in the #eng-onboarding Slack channel. Join 2 minutes early.' },
      { title: 'Introduce yourself', desc: 'Share your background, what excites you about the role, and any initial questions.' },
      { title: 'Align on first tasks', desc: 'Your lead will walk through your first sprint tickets and pair you with a buddy.' },
    ],
    attachments: [
      { name: 'Team Org Chart.pdf', size: '1.2 MB • PDF', type: 'file' },
      { name: 'Q3 Roadmap', size: 'Notion Link', type: 'link' },
    ],
    deadline: null,
  },
  '2': {
    step: 'Step 2 of 3 • Day 4',
    title: 'Security & Compliance Module',
    intro: 'Complete Chapter 3 of the mandatory Security Awareness training. This covers data handling, phishing prevention, and access control policies.',
    icon: Shield,
    status: 'In Progress',
    statusColor: '#4a40e0',
    est: '20 min',
    elapsed: '8 min',
    progress: 40,
    steps: [
      { title: 'Open the Security Portal', desc: 'Navigate to security.onboardease.com and log in with your SSO credentials.' },
      { title: 'Complete Chapter 3', desc: 'Watch the video module and pass the quiz with at least 80% to unlock the next chapter.' },
      { title: 'Download your certificate', desc: 'Once passed, download the completion certificate and upload it to your profile.' },
    ],
    attachments: [
      { name: 'Security Guide.pdf', size: '2.4 MB • PDF', type: 'file' },
      { name: 'Compliance Wiki', size: 'Notion Link', type: 'link' },
    ],
    deadline: 'Complete by 5:00 PM today',
  },
  '3': {
    step: 'Step 3 of 3 • Day 4',
    title: 'Digital ID Collection',
    intro: 'Upload a professional headshot for your company badge, Slack profile, and internal directory listing.',
    icon: Camera,
    status: 'Not Started',
    statusColor: '#006382',
    est: '10 min',
    elapsed: '0 min',
    progress: 0,
    steps: [
      { title: 'Choose a photo', desc: 'Use a well-lit, professional headshot. Casual is fine — just make sure your face is clearly visible.' },
      { title: 'Upload to the portal', desc: 'Go to profile.onboardease.com/photo and drag your image into the upload area.' },
      { title: 'Confirm badge preview', desc: 'Review how your badge will look and confirm. HR will print it within 24 hours.' },
    ],
    attachments: [
      { name: 'Photo Guidelines.pdf', size: '800 KB • PDF', type: 'file' },
    ],
    deadline: 'Due by end of Day 5',
  },

  // Day 5
  '4': {
    step: 'Step 1 of 3 • Day 5',
    title: 'Dev Environment Setup',
    intro: 'Install all required tooling, clone the monorepo, and verify your local development stack runs correctly with Docker.',
    icon: Monitor,
    status: 'Not Started',
    statusColor: '#4a40e0',
    est: '45 min',
    elapsed: '0 min',
    progress: 0,
    steps: [
      { title: 'Install Docker Desktop', desc: 'Download and install the latest version. Ensure you allocate at least 8GB of RAM in Docker settings.' },
      { title: 'Clone the Repository', desc: 'Use the SSH key from your welcome email to clone the core repo.', code: 'git clone git@gitlab.com:onboardease/core.git' },
      { title: 'Run Bootstrap Script', desc: 'Execute the setup script to pull images and configure local environment variables.', code: './scripts/bootstrap.sh --dev' },
      { title: 'Verify the stack', desc: 'Open http://localhost:3000 — you should see the dev dashboard with green health checks.' },
    ],
    attachments: [
      { name: 'Dev Setup Guide.pdf', size: '3.1 MB • PDF', type: 'file' },
      { name: 'Engineering Wiki', size: 'Notion Link', type: 'link' },
    ],
    deadline: 'Complete by end of Day 5',
  },
  '5': {
    step: 'Step 2 of 3 • Day 5',
    title: 'Codebase Walkthrough',
    intro: 'Join a guided 1-hour tour of the codebase architecture with a senior engineer. You\'ll cover the monorepo structure, key services, and deployment pipeline.',
    icon: Code,
    status: 'Not Started',
    statusColor: '#8126cf',
    est: '1 hr',
    elapsed: '0 min',
    progress: 0,
    steps: [
      { title: 'Join the walkthrough call', desc: 'Calendar invite has been sent. Your guide will be Marcus from Platform Engineering.' },
      { title: 'Take notes on architecture', desc: 'Focus on understanding the service boundaries, data flow, and how frontend connects to APIs.' },
      { title: 'Ask about testing patterns', desc: 'Understand the unit/integration/e2e testing strategy and where to find test utilities.' },
    ],
    attachments: [
      { name: 'Architecture Diagram.pdf', size: '1.8 MB • PDF', type: 'file' },
      { name: 'Service Map', size: 'Miro Board', type: 'link' },
    ],
    deadline: 'Scheduled at 2:00 PM',
  },
  '6': {
    step: 'Step 3 of 3 • Day 5',
    title: 'First Pull Request',
    intro: 'Find a "good first issue" in the backlog, implement a fix, and submit your first pull request for code review.',
    icon: Rocket,
    status: 'Not Started',
    statusColor: '#006382',
    est: '1-2 hrs',
    elapsed: '0 min',
    progress: 0,
    steps: [
      { title: 'Browse the issue tracker', desc: 'Look for issues tagged with "good-first-issue" in the GitLab board. Pick one that interests you.' },
      { title: 'Create a feature branch', desc: 'Follow the branch naming convention: feature/TICKET-ID-short-description.', code: 'git checkout -b feature/OE-142-fix-header-spacing' },
      { title: 'Implement and test locally', desc: 'Make your changes, write at least one unit test, and verify the existing test suite still passes.' },
      { title: 'Submit your PR', desc: 'Push your branch and open a merge request. Tag your buddy as reviewer and add a clear description.' },
    ],
    attachments: [
      { name: 'PR Template.md', size: '12 KB • Markdown', type: 'file' },
      { name: 'Code Style Guide', size: 'Notion Link', type: 'link' },
    ],
    deadline: null,
  },

  // Day 6
  '7': {
    step: 'Step 1 of 4 • Day 6',
    title: 'Team Lunch & Culture',
    intro: 'Join the engineering team for a casual lunch. This is a great opportunity to learn about team traditions, inside jokes, and how everyone collaborates.',
    icon: Coffee,
    status: 'Not Started',
    statusColor: '#b45309',
    est: '1 hr',
    elapsed: '0 min',
    progress: 0,
    steps: [
      { title: 'Meet at the lobby', desc: 'Head to the main lobby at 12:15 PM. The team usually gathers near the coffee station.' },
      { title: 'Lunch at the cafeteria', desc: 'The company cafeteria is on Floor 2. Meals are subsidized — just tap your badge to pay.' },
      { title: 'Ask about team rituals', desc: 'Every team has unique traditions. Ask about demo days, retros, and the Friday coffee chat.' },
    ],
    attachments: [],
    deadline: '12:30 PM today',
  },
  '8': {
    step: 'Step 2 of 4 • Day 6',
    title: 'Benefits & Perks Enrollment',
    intro: 'Review the full benefits package and enroll in your health insurance, 401k matching, and employee perks before the enrollment window closes.',
    icon: Heart,
    status: 'Not Started',
    statusColor: '#dc2626',
    est: '30 min',
    elapsed: '0 min',
    progress: 0,
    steps: [
      { title: 'Access the Benefits portal', desc: 'Log into benefits.onboardease.com with your SSO credentials.' },
      { title: 'Choose your health plan', desc: 'Compare PPO vs HMO options. The company covers 90% of premiums for individual plans.' },
      { title: 'Set up 401k contribution', desc: 'The company matches up to 4% of your salary. You can change this anytime.' },
      { title: 'Browse perks catalog', desc: "Don't forget the learning stipend ($1,500/year), wellness benefit, and WFH equipment allowance." },
    ],
    attachments: [
      { name: 'Benefits Overview.pdf', size: '4.2 MB • PDF', type: 'file' },
      { name: 'Perks Catalog', size: 'Internal Link', type: 'link' },
    ],
    deadline: 'Enrollment closes Friday',
  },
  '9': {
    step: 'Step 3 of 4 • Day 6',
    title: 'Internal Tools Training',
    intro: 'Complete guided tutorials for Jira, Confluence, and the internal deploy pipeline so you can contribute independently.',
    icon: Settings,
    status: 'Not Started',
    statusColor: '#4a40e0',
    est: '40 min',
    elapsed: '0 min',
    progress: 0,
    steps: [
      { title: 'Jira board walkthrough', desc: 'Learn the sprint board layout, how to move tickets, and how to log time against tasks.' },
      { title: 'Confluence documentation', desc: 'Understand where to find engineering docs, RFCs, and how to write your own pages.' },
      { title: 'Deploy pipeline overview', desc: 'Walk through a sample deployment from PR merge to production. Understand rollback procedures.' },
    ],
    attachments: [
      { name: 'Jira Cheat Sheet.pdf', size: '500 KB • PDF', type: 'file' },
      { name: 'Deploy Runbook', size: 'Notion Link', type: 'link' },
    ],
    deadline: null,
  },
  '10': {
    step: 'Step 4 of 4 • Day 6',
    title: 'Cross-Team Introduction',
    intro: 'Meet key stakeholders from Product, Design, and QA through a round of speed introductions. Each session is 10 minutes.',
    icon: Users,
    status: 'Not Started',
    statusColor: '#8126cf',
    est: '45 min',
    elapsed: '0 min',
    progress: 0,
    steps: [
      { title: 'Product Manager intro', desc: 'Meet Priya from Product. She\'ll explain the roadmap and how engineering and product collaborate.' },
      { title: 'Design team intro', desc: 'Chat with the UX team about the design system, Figma workflow, and handoff process.' },
      { title: 'QA introduction', desc: 'Learn about the QA process, how to write testable code, and the bug reporting flow.' },
    ],
    attachments: [
      { name: 'Team Directory.pdf', size: '1.5 MB • PDF', type: 'file' },
    ],
    deadline: 'Scheduled at 3:00 PM',
  },

  // Day 7
  '11': {
    step: 'Step 1 of 4 • Day 7',
    title: '1:1 with Engineering Manager',
    intro: 'Sit down with your EM to discuss your 30-60-90 day plan, career growth expectations, and your first real project assignment.',
    icon: Briefcase,
    status: 'Not Started',
    statusColor: '#4a40e0',
    est: '30 min',
    elapsed: '0 min',
    progress: 0,
    steps: [
      { title: 'Prepare your questions', desc: 'Think about what you\'d like to accomplish in your first 90 days and any concerns you have.' },
      { title: 'Review the 30-60-90 template', desc: 'Your manager will share a template. Fill in your initial thoughts before the meeting.' },
      { title: 'Discuss project assignment', desc: 'You\'ll be assigned to your first project. Understand the scope, timeline, and key stakeholders.' },
    ],
    attachments: [
      { name: '30-60-90 Template.pdf', size: '200 KB • PDF', type: 'file' },
      { name: 'Growth Framework', size: 'Notion Link', type: 'link' },
    ],
    deadline: 'Scheduled at 10:00 AM',
  },
  '12': {
    step: 'Step 2 of 4 • Day 7',
    title: 'Company Handbook Review',
    intro: 'Read and acknowledge the employee handbook covering company policies, PTO procedures, remote work guidelines, and expense reporting.',
    icon: BookOpen,
    status: 'Not Started',
    statusColor: '#006382',
    est: '25 min',
    elapsed: '0 min',
    progress: 0,
    steps: [
      { title: 'Read the handbook', desc: 'Access it at handbook.onboardease.com. Focus on the PTO, remote work, and expense sections.' },
      { title: 'Acknowledge policies', desc: 'Digitally sign the acknowledgment at the end of each section.' },
      { title: 'Set up expense tool', desc: 'Install the Expensify app and link it to your company account for future expense reports.' },
    ],
    attachments: [
      { name: 'Employee Handbook.pdf', size: '8.5 MB • PDF', type: 'file' },
    ],
    deadline: 'Due by end of Day 7',
  },
  '13': {
    step: 'Step 3 of 4 • Day 7',
    title: 'Feedback & Reflection',
    intro: 'Fill out the Week 1 feedback survey. Your honest input helps us improve the onboarding experience for future teammates.',
    icon: MessageSquare,
    status: 'Not Started',
    statusColor: '#8126cf',
    est: '10 min',
    elapsed: '0 min',
    progress: 0,
    steps: [
      { title: 'Open the survey', desc: 'You\'ll receive a link via email. It\'s also pinned in #onboarding-feedback on Slack.' },
      { title: 'Rate your experience', desc: 'Score each area from 1-5: documentation quality, buddy support, tooling setup, and team welcome.' },
      { title: 'Share open feedback', desc: 'Tell us what went well, what was confusing, and what you\'d change about the first week.' },
    ],
    attachments: [],
    deadline: null,
  },
  '14': {
    step: 'Step 4 of 4 • Day 7',
    title: 'Week 1 Celebration 🎉',
    intro: 'You made it through your first week! Join the team for a casual social to celebrate and reflect on everything you\'ve accomplished.',
    icon: Rocket,
    status: 'Not Started',
    statusColor: '#b45309',
    est: '1 hr',
    elapsed: '0 min',
    progress: 0,
    steps: [
      { title: 'Head to the lounge', desc: 'The celebration is at 4:30 PM in the 3rd floor lounge. Snacks and drinks are provided!' },
      { title: 'Share your highlight', desc: 'Each new joiner shares their favorite moment from the week. Keep it short and fun!' },
      { title: 'Collect your swag', desc: 'Pick up your OnboardEase welcome kit: hoodie, stickers, notebook, and a surprise gift.' },
    ],
    attachments: [],
    deadline: '4:30 PM today',
  },
};

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = taskDatabase[id] || taskDatabase['1'];
  const TaskIcon = task.icon;

  return (
    <Layout title="Task Details" showBack={true}>
      <div className="task-detail-page">
        {/* Task Header */}
        <section className="task-header-section">
          <div className="step-badge">{task.step}</div>
          <h1 className="task-title-main">{task.title}</h1>
          <p className="task-intro">{task.intro}</p>
        </section>

        {/* Instructions */}
        <div className="task-grid-container">
          <div className="instructions-column">
            <GlassCard className="instructions-card">
              <div className="card-top">
                <TaskIcon className="text-primary" size={24} />
                <h3>Step-by-Step Instructions</h3>
              </div>
              
              <div className="steps-list">
                {task.steps.map((step, i) => (
                  <div className="step-item" key={i}>
                    <div className="step-num">{i + 1}</div>
                    <div className="step-body">
                      <h4>{step.title}</h4>
                      <p>{step.desc}</p>
                      {step.code && (
                        <div className="code-block">
                          <code>{step.code}</code>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Attachments */}
            {task.attachments.length > 0 && (
              <div className="attachments-row">
                {task.attachments.map((att, i) => (
                  <div className="attachment-item glass" key={i}>
                    <div className={`attachment-icon-box ${att.type === 'link' ? 'bg-tertiary-light' : 'bg-primary-light'}`}>
                      {att.type === 'link' ? <ExternalLink className="text-tertiary" size={20} /> : <FileText className="text-primary" size={20} />}
                    </div>
                    <div className="attachment-info">
                      <span className="file-name">{att.name}</span>
                      <span className="file-meta">{att.size}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="sidebar-column">
            <div className="status-hero-card primary-gradient">
              <div className="status-label">Task Status</div>
              <div className="status-text">{task.status}</div>
              
              <div className="progress-mini-zone">
                <div className="progress-labels">
                  <span>Est: {task.est}</span>
                  <span>{task.elapsed} Elapsed</span>
                </div>
                <div className="mini-track">
                  <div className="mini-bar-glow" style={{ width: `${task.progress}%` }}></div>
                </div>
              </div>

              <button className="complete-btn-action">
                <CheckCircle size={20} />
                Mark as Complete
              </button>
            </div>

            {/* Support Box */}
            <div className="support-box-small">
              <h5>Need help?</h5>
              <div className="buddy-inline">
                <img 
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=200&h=200" 
                  alt="Buddy" 
                />
                <div className="buddy-info">
                  <span className="buddy-name">Sarah Chen</span>
                  <span className="buddy-label">Engineering Buddy</span>
                </div>
              </div>
              <button className="chat-action-inline" onClick={() => navigate('/chatbot')}>
                Chat with Sarah
              </button>
            </div>

            {/* Deadline Warning */}
            {task.deadline && (
              <div className="deadline-box-alert">
                <AlertCircle className="text-error" size={20} />
                <div className="alert-content">
                  <span className="alert-title">Deadline</span>
                  <p>{task.deadline}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TaskDetail;
