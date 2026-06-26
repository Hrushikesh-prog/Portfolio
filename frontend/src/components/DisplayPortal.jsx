import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Briefcase,
  FolderGit2,
  Terminal,
  Mail,
  ExternalLink,
  ArrowRight,
  Send,
  Lock,
  Compass,
  Zap,
  Award,
  Github,
  Linkedin,
  Phone,
  MapPin,
  GraduationCap
} from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';
import FloatingBot from './FloatingBot';

function DisplayPortal({ navigateTo, darkMode, setDarkMode }) {
  // Theme state passed down or sync
  const [introActive, setIntroActive] = useState(() => {
    // If completed once in session, bypass unless replayed
    return !sessionStorage.getItem('intro_completed');
  });

  // Cinematic narrative state
  const [narrativeIndex, setNarrativeIndex] = useState(0);
  const [isGravitySuspended, setIsGravitySuspended] = useState(true);
  const [projects, setProjects] = useState([]);
  const [experience, setExperience] = useState([]);
  const [skills, setSkills] = useState([]);
  const [achievements, setAchievements] = useState([]);

  // Contact Form states
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState({ message: '', type: '' });

  // Navigation active section tracking
  const [activeSection, setActiveSection] = useState('hero');

  const narrativeLines = [
    "[ SYSTEM ] Establishing handshake with ANTIGRAVITY server...",
    "[ DEPLOY ] Suspending local physics engine...",
    "[ AGENT  ] Fetching Hrushikesh's core models (React, Express, NLP)...",
    "[ STATUS ] Orbit secure. Zero-G environment ready."
  ];

  useEffect(() => {
    // Fetch records
    fetch('/api/projects').then(res => res.json()).then(setProjects).catch(console.error);
    fetch('/api/experience').then(res => res.json()).then(setExperience).catch(console.error);
    fetch('/api/skills').then(res => res.json()).then(setSkills).catch(console.error);
    fetch('/api/achievements').then(res => res.json()).then(setAchievements).catch(console.error);
  }, []);

  // Narrative timer
  useEffect(() => {
    if (!introActive) return;
    if (narrativeIndex < narrativeLines.length) {
      const timer = setTimeout(() => {
        setNarrativeIndex(prev => prev + 1);
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [introActive, narrativeIndex]);

  // Section observer for scroll highlights
  useEffect(() => {
    const sections = ['hero', 'education', 'experience', 'skills', 'projects', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const endIntro = () => {
    sessionStorage.setItem('intro_completed', 'true');
    setIntroActive(false);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setFormStatus({ message: '', type: '' });

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setFormStatus({ message: 'Telemetry successfully beamed to Hrushikesh!', type: 'success' });
        setForm({ name: '', email: '', message: '' });
      } else {
        setFormStatus({ message: 'Communication array offline. Please try again.', type: 'error' });
      }
    } catch (err) {
      setFormStatus({ message: 'Sync failed. Server unreachable.', type: 'error' });
    } finally {
      setSending(false);
    }
  };

  const replayIntro = () => {
    setNarrativeIndex(0);
    setIntroActive(true);
  };

  return (
    <div className="relative min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>

      {/* Animated canvas background + orbs */}
      <AnimatedBackground darkMode={darkMode} />

      {/* Floating Bot mascot */}
      <FloatingBot isGravitySuspended={isGravitySuspended} />

      {/* CINEMATIC INTERACTIVE STORY INTRO OVERLAY */}
      {introActive && (
        <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center p-6 select-none overflow-hidden">
          {/* Neon Orb background */}
          <div className="absolute w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] animate-pulse-delayed" />

          <div className="w-full max-w-xl flex flex-col gap-6 relative z-10">
            {/* HUD Core */}
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 rounded-full bg-slate-900 border border-emerald-500/20 flex items-center justify-center relative animate-float">
                <div className="absolute inset-0 rounded-full border border-cyan-500/40 animate-ping opacity-25" />
                <Terminal className="w-8 h-8 text-emerald-400" />
              </div>
            </div>

            <div className="glass bg-slate-950/80 rounded-2xl p-6 border border-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.05)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">Cinematic Console Setup</span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </div>

              {/* Narratives typing */}
              <div className="font-mono text-xs sm:text-sm space-y-3 min-h-[140px] text-emerald-400/90 leading-relaxed">
                {narrativeLines.slice(0, narrativeIndex).map((line, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">&gt;</span>
                    <span>{line}</span>
                  </div>
                ))}
                {narrativeIndex < narrativeLines.length ? (
                  <div className="flex items-center gap-1.5 animate-pulse text-slate-500">
                    <span className="text-slate-400 font-bold">&gt;</span>
                    <span>Synchronizing variables...</span>
                  </div>
                ) : (
                  <div className="text-cyan-400 font-semibold animate-pulse mt-4 flex items-center gap-2">
                    <Zap className="w-4 h-4" /> Orbit Lock Achieved. Press enter to proceed.
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={endIntro}
              className={`w-full py-4 rounded-xl font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                narrativeIndex >= narrativeLines.length
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-lg shadow-emerald-500/20 active:scale-[0.98]'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
              disabled={narrativeIndex < narrativeLines.length}
            >
              Enter Story Orbit <ArrowRight className="w-5 h-5" />
            </button>

            {narrativeIndex >= narrativeLines.length && (
              <span className="text-center text-[10px] text-slate-500 animate-pulse">
                Click anywhere outside or hit button to suspension
              </span>
            )}
          </div>
        </div>
      )}


      {/* FLOAT HUD NAVBAR (Antigravity download-inspired interface) */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl z-40">
        <div className="glass-hud rounded-full py-3.5 px-6 flex items-center justify-between border shadow-lg">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-bold text-sm">
              🚀
            </div>
            <span className="font-extrabold tracking-wider text-sm hidden sm:inline dark:text-white text-slate-950">
              V.L.H
            </span>
          </div>

          <nav className="flex items-center gap-1 sm:gap-2">
            {[
              { id: 'education', label: 'Education' },
              { id: 'experience', label: 'Story' },
              { id: 'skills', label: 'Skills' },
              { id: 'projects', label: 'Showcase' },
              { id: 'contact', label: 'Contact' }
            ].map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${activeSection === item.id
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-bold'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all text-sm"
              title="Toggle theme"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button
              onClick={() => navigateTo('/admin')}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all"
              title="Access Admin CMS"
            >
              <Lock className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 px-6 z-10 overflow-hidden">
        <div className="w-full max-w-5xl text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-500 dark:text-emerald-400 text-xs font-extrabold uppercase tracking-widest animate-float">
            <Sparkles className="w-3.5 h-3.5" /> Full-Stack Developer &amp; AI Software Engineer
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight leading-none text-slate-950 dark:text-white">
            V Lakshmi <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-500 via-cyan-400 to-cyan-500 bg-clip-text text-transparent glow-accent">
              Hrushikesh
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            Computer Science undergraduate at VIT-AP with hands-on experience in full-stack development and AI-driven workflows. Currently building intelligent marketing analytics tools at TuringIQ. Passionate about clean architecture, intuitive UI/UX design, and solving real-world problems through scalable code.
          </p>

          {/* Social / Contact Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <a href="https://github.com/hrushi1508" target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-full hover:text-slate-900 dark:hover:text-white hover:border-emerald-500/30 transition-all">
              <Github className="w-3.5 h-3.5" /> hrushi1508
            </a>
            <a href="https://www.linkedin.com/in/v-lakshmi-hrushikesh-36553b28b/" target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-full hover:text-slate-900 dark:hover:text-white hover:border-cyan-500/30 transition-all">
              <Linkedin className="w-3.5 h-3.5" /> V Lakshmi Hrushikesh
            </a>
            <span className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-full">
              <Mail className="w-3.5 h-3.5" /> vlakshmihrushikesh@gmail.com
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-full">
              <Phone className="w-3.5 h-3.5" /> +91 7989396037
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-full">
              <MapPin className="w-3.5 h-3.5" /> Amaravati, AP
            </span>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold rounded-xl shadow-lg hover:shadow-emerald-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
            >
              Send Message <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            {/* Certifications Link */}
            <a
              href="https://drive.google.com/drive/folders/10NsRgEE-ugCU-5_kG_v01NcQBmx0Snlc?usp=drive_link"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 glass text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white font-semibold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 hover:bg-slate-100 dark:hover:bg-white/5"
            >
              View Certifications <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className="py-24 sm:py-32 px-6 border-t border-slate-200 dark:border-white/5 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16 space-y-4">
            <div className="p-3 bg-cyan-500/10 rounded-2xl text-cyan-400 inline-block">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight">
              Education
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl text-sm sm:text-base font-medium">
              Academic foundation and formal qualifications
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {/* Primary Degree */}
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/5 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-2xl flex flex-col sm:flex-row gap-6">
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl text-cyan-400 shrink-0 self-start">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-500 bg-cyan-500/10 px-2.5 py-1 rounded-full">2022 – 2026</span>
                  <span className="text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full">CGPA: 8.62 / 10</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white">
                  B.Tech – Computer Science &amp; Engineering
                </h3>
                <h4 className="text-sm font-bold text-cyan-500 dark:text-cyan-400">
                  Vellore Institute of Technology, Andhra Pradesh (VIT-AP University)
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  Active member of Next Generation Club (NGC), Q-HUB, and the Entrepreneurship Club. Completed coursework in Data Structures, Algorithms, System Design, Databases, Computer Networks, and AI/ML fundamentals.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {['DSA', 'DBMS', 'OS', 'CN', 'AI/ML Fundamentals', 'System Design'].map((s, i) => (
                    <span key={i} className="text-xs font-semibold bg-slate-200/50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-xl border border-slate-300/30 dark:border-white/5">{s}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Secondary - Intermediate */}
            <div className="glass p-6 rounded-2xl border border-slate-200 dark:border-white/5 hover:border-cyan-500/30 transition-all duration-300 flex flex-col sm:flex-row gap-6">
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 shrink-0 self-start">
                <Award className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full">2020 – 2022</span>
                  <span className="text-xs font-semibold text-cyan-500 bg-cyan-500/10 px-2.5 py-1 rounded-full">Score: 9.17 / 10</span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-950 dark:text-white">Intermediate (MPC) — Class XII</h3>
                <h4 className="text-sm font-bold text-emerald-500 dark:text-emerald-400">Sri Chaitanya Jr College, Vijayawada</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE TIMELINE (Vertical story mode) */}
      <section id="experience" className="section-alt py-24 sm:py-32 px-6 relative z-10" style={{ borderTop: '1px solid var(--border-color)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16 space-y-4">
            <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-400 inline-block">
              <Briefcase className="w-6 h-6" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight">
              Chronological Path
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl text-sm sm:text-base font-medium">
              Hover items to inspect career modules and highlight tech matrices
            </p>
          </div>

          <div className="relative border-l border-slate-300 dark:border-slate-800 ml-4 sm:ml-32 space-y-12">
            {experience.map((exp, idx) => (
              <div
                key={exp.id || idx}
                className={`relative pl-8 sm:pl-12 group transition-all duration-500 ${isGravitySuspended ? 'hover:-translate-y-2' : ''
                  }`}
              >
                {/* Timeline node */}
                <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-emerald-500 flex items-center justify-center group-hover:scale-125 transition-all shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping opacity-75" />
                </span>

                {/* Date stamp */}
                <span className="hidden sm:block absolute -left-28 top-1 text-xs font-bold text-slate-400 uppercase tracking-widest text-right w-20">
                  {exp.period}
                </span>

                <div className="glass p-6 sm:p-8 rounded-2xl hover:border-emerald-500/30 transition-all duration-300 hover:shadow-2xl">
                  <span className="sm:hidden block text-xs font-bold text-emerald-500 uppercase tracking-wider mb-2">
                    {exp.period}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white">
                    {exp.role}
                  </h3>

                  <h4 className="text-sm font-bold text-emerald-500 dark:text-emerald-400 mt-1">
                    {exp.company}
                  </h4>

                  <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                    {exp.description}
                  </p>

                  {exp.tech && (
                    <div className="flex flex-wrap gap-2 mt-6">
                      {exp.tech.map((t, index) => (
                        <span key={index} className="text-xs font-semibold px-3 py-1 rounded-xl bg-slate-200/60 dark:bg-slate-900 border border-slate-300/40 dark:border-white/5 text-slate-700 dark:text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {experience.length === 0 && (
              <div className="text-center py-12 text-slate-500 font-medium">
                Syncing career logs...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SKILLS MATRIX (4 column categories layout) */}
      <section id="skills" className="section-normal py-24 sm:py-32 px-6 relative z-10" style={{ borderTop: '1px solid var(--border-color)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16 space-y-4">
            <div className="p-3 bg-cyan-500/10 rounded-2xl text-cyan-500 dark:text-cyan-400 inline-block">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight">
              Skills Architecture
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl text-sm sm:text-base font-medium">
              Integrated competencies mapping technical and structural frameworks
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((cat, idx) => (
              <div
                key={cat.id || idx}
                className={`glass p-6 rounded-2xl hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between ${isGravitySuspended ? 'animate-float' : ''
                  }`}
                style={{ animationDelay: `${idx * 1.5}s` }}
              >
                <div>
                  <h3 className="font-extrabold text-lg text-slate-950 dark:text-white mb-4 border-b border-slate-200 dark:border-white/5 pb-2">
                    {cat.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills && cat.skills.map((skill, index) => (
                      <span key={index} className="text-xs font-semibold bg-slate-200/50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-xl border border-slate-300/30 dark:border-white/5 hover:border-cyan-500/40 transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {skills.length === 0 && (
              <div className="col-span-full text-center py-12 text-slate-500 font-medium">
                Beaming technical configurations...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PROJECT SHOWCASE (Interactive Cards) */}
      <section id="projects" className="section-alt py-24 sm:py-32 px-6 relative z-10" style={{ borderTop: '1px solid var(--border-color)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16 space-y-4">
            <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-500 dark:text-emerald-400 inline-block">
              <FolderGit2 className="w-6 h-6" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight">
              Interactive Showcase
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl text-sm sm:text-base font-medium">
              Browse production-deployed engines and system codebases
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj, idx) => (
              <div
                key={proj.id || idx}
                className={`glass rounded-2xl overflow-hidden hover:border-emerald-500/30 transition-all duration-500 flex flex-col justify-between group shadow-xl ${isGravitySuspended ? 'hover:-translate-y-4' : ''
                  }`}
              >
                <div>
                  <div className="h-48 overflow-hidden relative border-b border-slate-200 dark:border-white/5 bg-slate-900">
                    <img
                      src={proj.image || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop"}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-950 dark:text-white group-hover:text-emerald-400 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm leading-relaxed whitespace-pre-line">
                      {proj.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech && proj.tech.map((t, index) => (
                      <span key={index} className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-200/80 dark:bg-slate-900 text-slate-600 dark:text-slate-400">
                        {t}
                      </span>
                    ))}
                  </div>

                  {proj.link && (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-cyan-500 dark:text-cyan-400 hover:text-cyan-400 text-xs font-bold flex items-center gap-1 hover:underline"
                    >
                      Project Repository <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* ACHIEVEMENTS & DESIGN-A-THON AWARDS */}
          {achievements.length > 0 && (
            <div className="mt-20 space-y-6 max-w-3xl mx-auto">
              {achievements.map((ach, idx) => (
                <div key={ach.id || idx} className="glass p-6 sm:p-8 rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 flex flex-col sm:flex-row items-center gap-6 shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 shrink-0">
                    <Award className="w-10 h-10" />
                  </div>
                  <div className="space-y-2 text-center sm:text-left">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                      {ach.date || 'Milestone'}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white mt-2">
                      {ach.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CERTIFICATIONS SECTION */}
      <section id="certifications" className="py-24 sm:py-32 px-6 border-t border-slate-200 dark:border-white/5 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16 space-y-4">
            <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-400 inline-block">
              <Award className="w-6 h-6" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight">
              Certifications
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl text-sm sm:text-base font-medium">
              Industry-recognized credentials and verified professional qualifications
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto mb-16">
            {[
              { title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2024', icon: '☁️', color: 'emerald' },
              { title: 'Full Stack Development (MERN)', issuer: 'Blackbucks', year: '2024', icon: '🥞', color: 'cyan' },
              { title: 'Data Science with Python', issuer: 'Finlatics', year: '2024', icon: '🐍', color: 'emerald' },
              { title: 'AI Fundamentals', issuer: 'IBM', year: '2024', icon: '🤖', color: 'cyan' },
              { title: 'Java (5 Star) Verified', issuer: 'HackerRank', year: '2024', icon: '☕', color: 'emerald' },
              { title: 'Python (5 Star) Verified', issuer: 'HackerRank', year: '2024', icon: '🏆', color: 'cyan' },
              { title: 'SQL (3 Star) Verified', issuer: 'HackerRank', year: '2024', icon: '🗄️', color: 'emerald' },
            ].map((cert, idx) => (
              <div key={idx} className={`glass rounded-2xl p-5 border hover:border-${cert.color}-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group`}>
                <div className="flex items-start gap-4">
                  <div className={`text-2xl p-2.5 rounded-xl bg-${cert.color}-500/10 border border-${cert.color}-500/20 shrink-0`}>
                    {cert.icon}
                  </div>
                  <div className="space-y-1 flex-1 min-w-0">
                    <span className={`text-[10px] font-extrabold uppercase tracking-wider text-${cert.color}-500`}>{cert.year}</span>
                    <h4 className="text-sm font-bold text-slate-950 dark:text-white leading-tight group-hover:text-emerald-500 transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{cert.issuer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <a
              href="https://drive.google.com/drive/folders/10NsRgEE-ugCU-5_kG_v01NcQBmx0Snlc?usp=drive_link"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 hover:border-emerald-500/50 rounded-2xl text-sm font-bold text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white transition-all hover:-translate-y-1"
            >
              <ExternalLink className="w-4 h-4" /> View All Certificates on Google Drive
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT INQUIRY SECTION */}
      <section id="contact" className="py-24 sm:py-32 px-6 border-t border-slate-200 dark:border-white/5 relative z-10">
        <div className="max-w-2xl mx-auto">
          <div className="flex flex-col items-center text-center mb-12 space-y-4">
            <div className="p-3 bg-cyan-500/10 rounded-2xl text-cyan-500 dark:text-cyan-400 inline-block">
              <Mail className="w-6 h-6" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight">
              Establish Orbit Link
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base font-medium">
              Submit dynamic inquiries; logs store securely inside admin control room
            </p>
          </div>

          <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 shadow-2xl">
            {formStatus.message && (
              <div className={`mb-6 p-4 rounded-xl border text-sm font-semibold flex items-center gap-3 ${formStatus.type === 'error'
                  ? 'bg-red-500/10 border-red-500/20 text-red-400'
                  : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                }`}>
                <span>{formStatus.message}</span>
              </div>
            )}

            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Sender Name</label>
                <input
                  type="text" required value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="V Lakshmi Hrushikesh"
                  className="w-full bg-slate-100/50 dark:bg-slate-900 border border-slate-300/60 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Return Address (Email)</label>
                <input
                  type="email" required value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="commander@turingiq.ai"
                  className="w-full bg-slate-100/50 dark:bg-slate-900 border border-slate-300/60 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Transmission Message</label>
                <textarea
                  required value={form.message} rows="4"
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="State project constraints, technology stacks, or scheduling details..."
                  className="w-full bg-slate-100/50 dark:bg-slate-900 border border-slate-300/60 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 text-sm transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold rounded-xl shadow-lg hover:shadow-emerald-500/20 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {sending ? (
                  <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <> Beaming Transmission <Send className="w-4 h-4" /> </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER AREA */}
      <footer className="py-16 border-t border-slate-200 dark:border-white/5 relative z-10">
        <div className="max-w-5xl mx-auto px-6 flex flex-col items-center gap-8">
          {/* Brand */}
          <div className="text-center">
            <div className="text-2xl font-black tracking-tight text-slate-950 dark:text-white mb-1">
              V Lakshmi <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">Hrushikesh</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Full-Stack Developer · AI Software Engineer · UI/UX</p>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href="https://github.com/hrushi1508" target="_blank" rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 glass rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-emerald-500/30 transition-all">
              <Github className="w-3.5 h-3.5" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/v-lakshmi-hrushikesh-36553b28b/" target="_blank" rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 glass rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-cyan-500/30 transition-all">
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn
            </a>
            <a href="https://www.hackerrank.com/profile/vlakshmihrushik1" target="_blank" rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 glass rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-emerald-500/30 transition-all">
              <Sparkles className="w-3.5 h-3.5" /> HackerRank
            </a>
            <a href="mailto:vlakshmihrushikesh@gmail.com"
              className="flex items-center gap-2 px-4 py-2 glass rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-all">
              <Mail className="w-3.5 h-3.5" /> vlakshmihrushikesh@gmail.com
            </a>
            <a href="https://drive.google.com/drive/folders/10NsRgEE-ugCU-5_kG_v01NcQBmx0Snlc?usp=drive_link" target="_blank" rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 glass rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-emerald-500/30 transition-all">
              <ExternalLink className="w-3.5 h-3.5" /> Certifications
            </a>
          </div>

          <div className="text-center text-[10px] text-slate-500 dark:text-slate-500 space-y-1">
            <p>Portfolio CMS v1.0.0 · Built with React, Express &amp; Tailwind CSS v4</p>
            <p>Zero-G Environment Suspended via Antigravity Vector</p>
          </div>
        </div>
      </footer>

      {/* FLOATING CONTROLS HUD (Cinematic movie control HUD) */}
      <div className="fixed bottom-6 left-6 z-40">
        <div className="glass-hud rounded-full py-2 px-4 flex items-center gap-4 border shadow-xl text-xs font-semibold">
          <button
            onClick={replayIntro}
            className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
            title="Replay Cinematic Start sequence"
          >
            🎬 <span className="hidden sm:inline">Intro Log</span>
          </button>

          <div className="w-px h-4 bg-slate-300 dark:bg-slate-800" />

          {/* Simulated Gravity Toggler */}
          <button
            onClick={() => setIsGravitySuspended(!isGravitySuspended)}
            className={`flex items-center gap-1.5 transition-colors ${isGravitySuspended
                ? 'text-emerald-500 dark:text-emerald-400 font-bold glow-accent'
                : 'text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            title="Suspends layout gravity vectors, adding subtle floating effects"
          >
            🛸 {isGravitySuspended ? 'Zero-G Active' : 'Physics Restored'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DisplayPortal;
