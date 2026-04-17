import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import FileUpload from '../components/FileUpload';

// Animated counter hook
const useCounter = (target, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration, start]);
  return count;
};

const StatsSection = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const total = useCounter(12847, 2000, visible);
  const accuracy = useCounter(94, 1500, visible);
  const tampered = useCounter(8231, 2000, visible);
  const courts = useCounter(37, 1800, visible);

  const stats = [
    { value: total.toLocaleString(), label: 'Evidence Analyzed', icon: '🔬', color: '#06b6d4', suffix: '+' },
    { value: accuracy, label: 'Detection Accuracy', icon: '🎯', color: '#22c55e', suffix: '%' },
    { value: tampered.toLocaleString(), label: 'Tampering Detected', icon: '🚨', color: '#ef4444', suffix: '+' },
    { value: courts, label: 'Courts Supported', icon: '⚖️', color: '#8b5cf6', suffix: '+' },
  ];

  return (
    <div ref={ref} style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px',
      margin: '0 auto',
      maxWidth: '880px',
    }}>
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="glass-card animate-fade-in-up"
          style={{ padding: '28px 24px', textAlign: 'center', animationDelay: `${i * 0.1}s` }}
        >
          <div style={{ fontSize: '28px', marginBottom: '10px' }}>{stat.icon}</div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '32px',
            fontWeight: 800,
            color: stat.color,
            lineHeight: 1,
            marginBottom: '6px',
          }}>
            {stat.value}{stat.suffix}
          </div>
          <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 500 }}>{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

const FEATURES = [
  {
    icon: '🖼️',
    title: 'Image Forensics',
    desc: 'Error Level Analysis (ELA), noise pattern detection, AI-generated image detection, and EXIF metadata verification.',
    tags: ['ELA Analysis', 'Deepfake AI', 'EXIF Check'],
    color: '#8b5cf6',
  },
  {
    icon: '🎥',
    title: 'Video Deepfakes',
    desc: 'Frame-by-frame consistency analysis, facial blinking patterns, lip-audio sync detection using XceptionNet-inspired methods.',
    tags: ['Face Consistency', 'Audio Sync', 'Frame Diff'],
    color: '#06b6d4',
  },
  {
    icon: '📄',
    title: 'Document Tampering',
    desc: 'PDF header validation, embedded script detection, digital signature verification, and font inconsistency analysis.',
    tags: ['PDF Parser', 'Sig Verify', 'Font Check'],
    color: '#f59e0b',
  },
  {
    icon: '💬',
    title: 'Chat Export Forensics',
    desc: 'WhatsApp/Telegram screenshot authenticity checks, timestamp consistency, message format and contact hash validation.',
    tags: ['WA Forensics', 'Timestamp', 'Format Check'],
    color: '#22c55e',
  },
  {
    icon: '⛓️',
    title: 'Blockchain Custody',
    desc: 'SHA-256 file hash immutably stored on distributed ledger for tamper-proof chain of custody admissible in court.',
    tags: ['SHA-256', 'Immutable', 'Court-Ready'],
    color: '#ec4899',
  },
  {
    icon: '📊',
    title: 'Explainable AI Reports',
    desc: 'Every verdict comes with detailed reasoning, confidence scores, and annotated forensic reports — no black-box output.',
    tags: ['XAI', 'PDF Export', 'Confidence'],
    color: '#14b8a6',
  },
];

const USE_CASES = [
  { icon: '👮', title: 'Law Enforcement', desc: 'Rapid digital evidence triage — authenticate screenshots, videos, and documents within minutes.' },
  { icon: '⚖️', title: 'Courts & Judges', desc: 'Real-time verification during proceedings with explainable AI reasoning every judge can understand.' },
  { icon: '🏢', title: 'Corporate Legal', desc: 'Validate contracts, emails, and digital communications in disputes and arbitration cases.' },
  { icon: '👤', title: 'Individuals', desc: 'Protect yourself from harassment-based fake evidence. Verify before you share or submit.' },
  { icon: '🔍', title: 'HR Departments', desc: 'Investigate workplace misconduct complaints backed by authentic digital evidence.' },
  { icon: '📰', title: 'Journalism', desc: 'Verify media authenticity before publishing — combat misinformation and deepfakes.' },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Upload Evidence', desc: 'Drag-and-drop any digital file — images, videos, PDF, or chat exports. Your file is encrypted upon upload.', icon: '📤' },
  { step: '02', title: 'Cryptographic Hash', desc: 'A SHA-256 fingerprint is generated immediately, ensuring the file is never altered during analysis.', icon: '🔐' },
  { step: '03', title: 'Multi-Modal Analysis', desc: 'Our forensic engine runs ELA, noise analysis, metadata checks, and AI detection simultaneously.', icon: '🔬' },
  { step: '04', title: 'AI Verdict', desc: 'Ensemble models weigh all indicators and generate a confidence score with full explanations.', icon: '🧠' },
  { step: '05', title: 'Court-Ready Report', desc: 'Download a PDF forensic report with blockchain reference, ready for legal submission.', icon: '📋' },
];

const Home = () => {
  return (
    <div className="bg-mesh" style={{ minHeight: '100vh', paddingTop: '64px' }}>
      {/* ===== HERO ===== */}
      <section style={{
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Grid background */}
        <div className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 0.15 }} />

        {/* Floating blobs */}
        <div style={{
          position: 'absolute', top: '15%', right: '10%',
          width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '20%', left: '5%',
          width: '350px', height: '350px',
          background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          {/* Badge */}
          <div className="animate-fade-in-up" style={{ marginBottom: '24px' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '30px',
              fontSize: '11px',
              fontWeight: 600,
              color: '#94a3b8',
              letterSpacing: '0.05em',
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-teal)', display: 'inline-block', opacity: 0.6 }} />
              AI-POWERED DIGITAL FORENSICS PLATFORM
            </span>
          </div>

          {/* Headline */}
          <h1
            className="animate-fade-in-up delay-100"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(36px, 6vw, 68px)',
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: '24px',
              opacity: 0,
              animation: 'fadeInUp 0.8s 0.1s ease forwards',
            }}
          >
            When Digital Evidence Enters the Courtroom,{' '}
            <span style={{
              background: 'linear-gradient(135deg, var(--text-primary), var(--color-teal))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Truth Enters With It
            </span>
          </h1>

          <p
            className="animate-fade-in-up delay-200"
            style={{
              fontSize: '18px',
              color: '#64748b',
              maxWidth: '640px',
              margin: '0 auto 40px',
              lineHeight: 1.8,
              opacity: 0,
              animation: 'fadeInUp 0.8s 0.2s ease forwards',
            }}
          >
            CrisisguardAI detects manipulated images, deepfake videos, tampered documents, and fake chat screenshots — generating court-admissible forensic reports with blockchain chain of custody.
          </p>

          {/* CTAs */}
          <div
            className="animate-fade-in-up delay-300"
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: '64px',
              opacity: 0,
              animation: 'fadeInUp 0.8s 0.3s ease forwards',
            }}
          >
            <a href="#upload" style={{ textDecoration: 'none' }}>
              <button className="btn-primary" style={{ padding: '14px 32px', fontSize: '15px' }}>
                Analyze Evidence Free →
              </button>
            </a>
            <Link to="/how-it-works" style={{ textDecoration: 'none' }}>
              <button className="btn-secondary" style={{ padding: '14px 32px', fontSize: '15px' }}>
                How It Works
              </button>
            </Link>
          </div>

          {/* Trust badges */}
          <div
            className="animate-fade-in-up delay-400"
            style={{
              display: 'flex',
              gap: '24px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              opacity: 0,
              animation: 'fadeInUp 0.8s 0.4s ease forwards',
            }}
          >
            {['256-bit Encryption', 'Blockchain Evidence Trail', 'ISO 27037 Compliant', 'Results in < 60s'].map((item, idx) => (
              <span key={item} style={{ fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '12px' }}>
                {idx > 0 && <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#334155' }} />}
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section style={{ padding: '60px 24px', background: 'rgba(0,0,0,0.3)', borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <StatsSection />
      </section>

      {/* ===== EVIDENCE TYPES ===== */}
      <section style={{ padding: '100px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <p className="section-label">Multi-Modal Detection</p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 4vw, 42px)',
            fontWeight: 800,
            color: '#f1f5f9',
          }}>
            Every Type of Digital Evidence, Covered
          </h2>
          <p style={{ color: '#64748b', fontSize: '16px', marginTop: '16px', maxWidth: '520px', margin: '16px auto 0' }}>
            One platform to verify images, videos, documents, and chat screenshots with certified AI forensics.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {FEATURES.map((feature, i) => (
            <div
              key={feature.title}
              className="glass-card animate-fade-in-up"
              style={{
                padding: '28px',
                opacity: 0,
                animation: `fadeInUp 0.6s ${i * 0.08}s ease forwards`,
                borderTop: `2px solid ${feature.color}44`,
              }}
            >
              <div style={{
                width: '52px', height: '52px',
                borderRadius: '14px',
                background: `${feature.color}18`,
                border: `1px solid ${feature.color}33`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '24px',
                marginBottom: '16px',
              }}>
                {feature.icon}
              </div>
              <h3 style={{ fontWeight: 700, fontSize: '17px', color: '#f1f5f9', marginBottom: '10px' }}>
                {feature.title}
              </h3>
              <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.7, marginBottom: '16px' }}>
                {feature.desc}
              </p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {feature.tags.map(tag => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      padding: '3px 10px',
                      borderRadius: '20px',
                      background: `${feature.color}18`,
                      color: feature.color,
                      border: `1px solid ${feature.color}33`,
                      letterSpacing: '0.08em',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section style={{
        padding: '100px 24px',
        background: 'rgba(0,0,0,0.3)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <p className="section-label">Quick Start</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: '#f1f5f9' }}>
              How It Works
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
            {/* Vertical line */}
            <div style={{
              position: 'absolute',
              left: '31px',
              top: '60px',
              bottom: '60px',
              width: '2px',
              background: 'linear-gradient(to bottom, rgba(6,182,212,0.6), rgba(139,92,246,0.3), transparent)',
            }} />
            {HOW_IT_WORKS.map((step, i) => (
              <div
                key={step.step}
                className="animate-fade-in-up"
                style={{
                  display: 'flex',
                  gap: '20px',
                  alignItems: 'flex-start',
                  opacity: 0,
                  animation: `fadeInUp 0.6s ${i * 0.1}s ease forwards`,
                }}
              >
                <div style={{
                  width: '64px', height: '64px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(139,92,246,0.1))',
                  border: '1px solid rgba(6,182,212,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                  position: 'relative',
                  zIndex: 1,
                }}>
                  <span style={{ fontSize: '24px' }}>{step.icon}</span>
                </div>
                <div className="glass-card" style={{ flex: 1, padding: '20px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#475569', fontWeight: 600 }}>
                      STEP {step.step}
                    </span>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#334155' }} />
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: '16px', color: '#e2e8f0', marginBottom: '6px' }}>
                    {step.title}
                  </h3>
                  <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.6 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== USE CASES ===== */}
      <section style={{ padding: '100px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <p className="section-label">Who Relies On Us</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: '#f1f5f9' }}>
            Built for Every Stakeholder in Justice
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          {USE_CASES.map((uc, i) => (
            <div
              key={uc.title}
              className="glass-card animate-fade-in-up"
              style={{
                padding: '24px',
                opacity: 0,
                animation: `fadeInUp 0.6s ${i * 0.08}s ease forwards`,
              }}
            >
              <div style={{ fontSize: '36px', marginBottom: '12px' }}>{uc.icon}</div>
              <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '8px' }}>{uc.title}</h3>
              <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.6 }}>{uc.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== UPLOAD SECTION ===== */}
      <section
        id="upload"
        style={{
          padding: '100px 24px',
          background: 'rgba(0,0,0,0.3)',
          borderTop: '1px solid rgba(255,255,255,0.04)',
        }}
      >
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <p className="section-label">Free Analysis</p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 4vw, 42px)',
            fontWeight: 800,
            color: '#f1f5f9',
            marginBottom: '12px',
          }}>
            Analyze Your Evidence Now
          </h2>
          <p style={{ color: '#64748b', fontSize: '16px', marginBottom: '48px' }}>
            Upload any suspicious digital file and receive a detailed forensic report in under 60 seconds.
          </p>
          <FileUpload />
        </div>
      </section>

      {/* ===== FOOTER QUOTE ===== */}
      <section style={{
        padding: '80px 24px',
        textAlign: 'center',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ fontSize: '32px', marginBottom: '20px' }}>⚖️</div>
          <blockquote style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(18px, 3vw, 28px)',
            fontWeight: 700,
            color: '#e2e8f0',
            lineHeight: 1.5,
            marginBottom: '20px',
          }}>
            "In cybercrime, the evidence itself is often the crime.
            <span style={{ color: '#06b6d4' }}> When digital evidence enters the courtroom, truth enters with it.</span>"
          </blockquote>
          <p style={{ color: '#334155', fontSize: '13px', letterSpacing: '0.05em' }}>
            — The CrisisguardAI Mission Statement
          </p>
        </div>

        {/* Footer Links */}
        <div style={{
          marginTop: '60px',
          paddingTop: '40px',
          borderTop: '1px solid rgba(255,255,255,0.04)',
          display: 'flex',
          justifyContent: 'center',
          gap: '32px',
          flexWrap: 'wrap',
        }}>
          {[
            { to: '/', label: 'Analyze Evidence' },
            { to: '/dashboard', label: 'Dashboard' },
            { to: '/how-it-works', label: 'How It Works' },
            { to: '/about', label: 'About' },
          ].map(link => (
            <Link key={link.to} to={link.to} style={{ color: '#334155', textDecoration: 'none', fontSize: '13px', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#06b6d4'}
              onMouseLeave={e => e.target.style.color = '#334155'}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <p style={{ color: '#1e293b', fontSize: '12px', marginTop: '24px' }}>
          © 2026 CrisisguardAI. Digital Evidence Integrity Verification System. All rights reserved.
        </p>
      </section>
    </div>
  );
};

export default Home;