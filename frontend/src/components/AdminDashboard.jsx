import React, { useState, useEffect } from 'react';
import { 
  FolderGit2, 
  Briefcase, 
  Sparkles, 
  Mail, 
  LogOut, 
  Plus, 
  Edit3, 
  Trash2, 
  ExternalLink,
  Save, 
  X, 
  CheckCircle,
  Eye
} from 'lucide-react';

function AdminDashboard({ token, onLogout, navigateTo }) {
  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [experience, setExperience] = useState([]);
  const [skills, setSkills] = useState([]);
  const [messages, setMessages] = useState([]);
  
  // Loading and feedback states
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ message: '', type: '' });
  
  // Form states
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  
  // Projects form
  const [projectForm, setProjectForm] = useState({ title: '', description: '', tech: '', link: '', image: '' });
  // Experience form
  const [experienceForm, setExperienceForm] = useState({ role: '', company: '', period: '', description: '', tech: '' });
  // Skills form
  const [skillsForm, setSkillsForm] = useState({ category: '', skills: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [projRes, expRes, skillRes, msgRes] = await Promise.all([
        fetch('/api/projects'),
        fetch('/api/experience'),
        fetch('/api/skills'),
        fetch('/api/messages', { headers: { Authorization: `Bearer ${token}` } })
      ]);

      const [projData, expData, skillData, msgData] = await Promise.all([
        projRes.json(),
        expRes.json(),
        skillRes.json(),
        msgRes.json()
      ]);

      setProjects(projData);
      setExperience(expData);
      setSkills(skillData);
      setMessages(msgData);
    } catch (err) {
      showFeedback('Failed to synchronize local database files.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showFeedback = (msg, type = 'success') => {
    setFeedback({ message: msg, type });
    setTimeout(() => setFeedback({ message: '', type: '' }), 4000);
  };

  // Generic CRUD runner
  const handleCrud = async (endpoint, method, body = null, id = null) => {
    setLoading(true);
    const url = id ? `/api/${endpoint}/${id}` : `/api/${endpoint}`;
    
    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: body ? JSON.stringify(body) : null
      });

      if (res.ok) {
        showFeedback(`Successfully updated ${endpoint}.`);
        fetchData();
        resetForms();
      } else {
        const errData = await res.json();
        showFeedback(errData.error || `Failed operation on ${endpoint}.`, 'error');
      }
    } catch (err) {
      showFeedback('Database connection timeout error.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const resetForms = () => {
    setIsEditing(false);
    setEditId(null);
    setProjectForm({ title: '', description: '', tech: '', link: '', image: '' });
    setExperienceForm({ role: '', company: '', period: '', description: '', tech: '' });
    setSkillsForm({ category: '', skills: '' });
  };

  // Submit handers
  const submitProject = (e) => {
    e.preventDefault();
    const formatted = {
      ...projectForm,
      tech: projectForm.tech.split(',').map(s => s.trim()).filter(Boolean)
    };
    if (isEditing) {
      handleCrud('projects', 'PUT', formatted, editId);
    } else {
      handleCrud('projects', 'POST', formatted);
    }
  };

  const submitExperience = (e) => {
    e.preventDefault();
    const formatted = {
      ...experienceForm,
      tech: experienceForm.tech.split(',').map(s => s.trim()).filter(Boolean)
    };
    if (isEditing) {
      handleCrud('experience', 'PUT', formatted, editId);
    } else {
      handleCrud('experience', 'POST', formatted);
    }
  };

  const submitSkills = (e) => {
    e.preventDefault();
    const formatted = {
      category: skillsForm.category,
      skills: skillsForm.skills.split(',').map(s => s.trim()).filter(Boolean)
    };
    if (isEditing) {
      handleCrud('skills', 'PUT', formatted, editId);
    } else {
      handleCrud('skills', 'POST', formatted);
    }
  };

  const deleteItem = (endpoint, id) => {
    if (window.confirm('Are you sure you want to delete this resource?')) {
      handleCrud(endpoint, 'DELETE', null, id);
    }
  };

  // Populate form for Edit
  const startEditProject = (p) => {
    setIsEditing(true);
    setEditId(p.id);
    setProjectForm({
      title: p.title || '',
      description: p.description || '',
      tech: p.tech ? p.tech.join(', ') : '',
      link: p.link || '',
      image: p.image || ''
    });
  };

  const startEditExperience = (e) => {
    setIsEditing(true);
    setEditId(e.id);
    setExperienceForm({
      role: e.role || '',
      company: e.company || '',
      period: e.period || '',
      description: e.description || '',
      tech: e.tech ? e.tech.join(', ') : ''
    });
  };

  const startEditSkills = (s) => {
    setIsEditing(true);
    setEditId(s.id);
    setSkillsForm({
      category: s.category || '',
      skills: s.skills ? s.skills.join(', ') : ''
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row">
      {/* Toast Alert */}
      {feedback.message && (
        <div className={`fixed bottom-6 right-6 z-50 px-6 py-4 rounded-xl border flex items-center gap-3 shadow-2xl transition-all animate-bounce ${
          feedback.type === 'error' 
            ? 'bg-red-950/90 text-red-300 border-red-500/30' 
            : 'bg-emerald-950/90 text-emerald-300 border-emerald-500/30'
        }`}>
          <CheckCircle className="w-5 h-5" />
          <span className="text-sm font-semibold">{feedback.message}</span>
        </div>
      )}

      {/* Sidebar Panel */}
      <aside className="w-full md:w-72 bg-slate-950 border-r border-white/5 flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-white/5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center font-bold text-slate-950">
              CMS
            </div>
            <div>
              <h2 className="font-bold text-white tracking-wide">CMS Control Room</h2>
              <span className="text-xs text-slate-400">V Lakshmi Hrushikesh</span>
            </div>
          </div>

          <nav className="p-4 space-y-1">
            <button
              onClick={() => { setActiveTab('projects'); resetForms(); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'projects' 
                  ? 'bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 text-emerald-400 border border-emerald-500/20' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <FolderGit2 className="w-4 h-4" /> Showcase Projects
            </button>

            <button
              onClick={() => { setActiveTab('experience'); resetForms(); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'experience' 
                  ? 'bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 text-emerald-400 border border-emerald-500/20' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <Briefcase className="w-4 h-4" /> Career Experience
            </button>

            <button
              onClick={() => { setActiveTab('skills'); resetForms(); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'skills' 
                  ? 'bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 text-emerald-400 border border-emerald-500/20' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <Sparkles className="w-4 h-4" /> Skills Matrix
            </button>

            <button
              onClick={() => { setActiveTab('messages'); resetForms(); }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'messages' 
                  ? 'bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 text-emerald-400 border border-emerald-500/20' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <span className="flex items-center gap-3"><Mail className="w-4 h-4" /> User Inquiries</span>
              {messages.length > 0 && (
                <span className="bg-cyan-500/20 text-cyan-400 text-xs px-2 py-0.5 rounded-full font-bold">
                  {messages.length}
                </span>
              )}
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-white/5 space-y-3">
          <button
            onClick={() => navigateTo('/')}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-slate-400 hover:text-white glass rounded-xl transition-all"
          >
            <Eye className="w-4 h-4" /> View Live Profile
          </button>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/10 rounded-xl transition-all"
          >
            <LogOut className="w-4 h-4" /> Lock Out
          </button>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight capitalize text-white">
              {activeTab} Management
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Synchronize, create, modify, and delete JSON records in database files
            </p>
          </div>
          {activeTab !== 'messages' && !isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold px-5 py-3 rounded-xl shadow-lg transition-all active:scale-[0.98]"
            >
              <Plus className="w-5 h-5" /> Add New Record
            </button>
          )}
        </header>

        {/* Dynamic Form Editor */}
        {isEditing && activeTab !== 'messages' && (
          <div className="glass rounded-2xl p-6 border border-white/10 mb-8 max-w-3xl animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <h3 className="font-bold text-white text-lg flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-emerald-400" />
                {editId ? 'Modify Current Record' : 'Deploy New Record'}
              </h3>
              <button 
                onClick={resetForms}
                className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* PROJECTS FORM */}
            {activeTab === 'projects' && (
              <form onSubmit={submitProject} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Project Title</label>
                    <input 
                      type="text" required value={projectForm.title} 
                      onChange={e => setProjectForm({...projectForm, title: e.target.value})} 
                      placeholder="e.g. AI Dev Assistant" 
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/60 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">External Link / GitHub</label>
                    <input 
                      type="url" required value={projectForm.link} 
                      onChange={e => setProjectForm({...projectForm, link: e.target.value})} 
                      placeholder="https://github.com/..." 
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/60 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Description</label>
                  <textarea 
                    required value={projectForm.description} rows="3"
                    onChange={e => setProjectForm({...projectForm, description: e.target.value})} 
                    placeholder="Provide details about engineering scope and outcomes..." 
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/60 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Tech Stack (comma separated)</label>
                    <input 
                      type="text" required value={projectForm.tech} 
                      onChange={e => setProjectForm({...projectForm, tech: e.target.value})} 
                      placeholder="React, Node.js, GCP" 
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/60 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Cover Image URL</label>
                    <input 
                      type="text" required value={projectForm.image} 
                      onChange={e => setProjectForm({...projectForm, image: e.target.value})} 
                      placeholder="https://unsplash.com/..." 
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/60 text-sm"
                    />
                  </div>
                </div>
                
                <div className="flex gap-3 justify-end pt-4">
                  <button type="button" onClick={resetForms} className="px-5 py-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition-all text-sm font-semibold">Cancel</button>
                  <button type="submit" disabled={loading} className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl shadow-lg transition-all text-sm">
                    <Save className="w-4 h-4" /> Save Project
                  </button>
                </div>
              </form>
            )}

            {/* EXPERIENCE FORM */}
            {activeTab === 'experience' && (
              <form onSubmit={submitExperience} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Role/Title</label>
                    <input 
                      type="text" required value={experienceForm.role} 
                      onChange={e => setExperienceForm({...experienceForm, role: e.target.value})} 
                      placeholder="AI Software Engineer" 
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/60 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Company/Organization</label>
                    <input 
                      type="text" required value={experienceForm.company} 
                      onChange={e => setExperienceForm({...experienceForm, company: e.target.value})} 
                      placeholder="TuringIQ" 
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/60 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Period</label>
                    <input 
                      type="text" required value={experienceForm.period} 
                      onChange={e => setExperienceForm({...experienceForm, period: e.target.value})} 
                      placeholder="e.g. 2024 - Present" 
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/60 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Description</label>
                  <textarea 
                    required value={experienceForm.description} rows="3"
                    onChange={e => setExperienceForm({...experienceForm, description: e.target.value})} 
                    placeholder="Elaborate on core contributions..." 
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/60 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Tech Stack / Key Skills (comma separated)</label>
                  <input 
                    type="text" required value={experienceForm.tech} 
                    onChange={e => setExperienceForm({...experienceForm, tech: e.target.value})} 
                    placeholder="Anthropic LLMs, GCP, React" 
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/60 text-sm"
                  />
                </div>
                
                <div className="flex gap-3 justify-end pt-4">
                  <button type="button" onClick={resetForms} className="px-5 py-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition-all text-sm font-semibold">Cancel</button>
                  <button type="submit" disabled={loading} className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl shadow-lg transition-all text-sm">
                    <Save className="w-4 h-4" /> Save Experience
                  </button>
                </div>
              </form>
            )}

            {/* SKILLS FORM */}
            {activeTab === 'skills' && (
              <form onSubmit={submitSkills} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Skill Category</label>
                  <input 
                    type="text" required value={skillsForm.category} 
                    onChange={e => setSkillsForm({...skillsForm, category: e.target.value})} 
                    placeholder="e.g. AI Tools / Languages / Cloud" 
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/60 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Skills (comma separated)</label>
                  <input 
                    type="text" required value={skillsForm.skills} 
                    onChange={e => setSkillsForm({...skillsForm, skills: e.target.value})} 
                    placeholder="Python, Java, C++, Golang" 
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/60 text-sm"
                  />
                </div>
                
                <div className="flex gap-3 justify-end pt-4">
                  <button type="button" onClick={resetForms} className="px-5 py-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition-all text-sm font-semibold">Cancel</button>
                  <button type="submit" disabled={loading} className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl shadow-lg transition-all text-sm">
                    <Save className="w-4 h-4" /> Save Skill Matrix
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* LISTINGS DISPLAY */}
        {loading && (
          <div className="flex items-center gap-3 py-10 text-slate-400">
            <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <span>Syncing database records...</span>
          </div>
        )}

        {!loading && (
          <>
            {/* PROJECTS VIEW */}
            {activeTab === 'projects' && (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {projects.map(p => (
                  <div key={p.id} className="glass rounded-2xl border border-white/5 p-6 flex flex-col justify-between hover:border-emerald-500/30 transition-all duration-300 shadow-xl group">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                          {p.title}
                        </h4>
                        <div className="flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-all">
                          <button 
                            onClick={() => startEditProject(p)}
                            className="p-2 rounded-xl bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 transition-all"
                            title="Edit Record"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => deleteItem('projects', p.id)}
                            className="p-2 rounded-xl bg-slate-800 hover:bg-red-500 hover:text-white text-slate-300 transition-all"
                            title="Delete Record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        {p.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {p.tech && p.tech.map((t, idx) => (
                          <span key={idx} className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-lg">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noreferrer" className="text-cyan-400 text-xs font-semibold flex items-center gap-1 hover:underline self-start">
                        Project Repository <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                ))}
                {projects.length === 0 && (
                  <div className="col-span-full py-16 text-center text-slate-500 glass rounded-2xl border border-dashed border-white/10">
                    No projects found in `projects.json`. Click "Add New Record" to begin.
                  </div>
                )}
              </div>
            )}

            {/* EXPERIENCE VIEW */}
            {activeTab === 'experience' && (
              <div className="space-y-4 max-w-4xl">
                {experience.map(exp => (
                  <div key={exp.id} className="glass rounded-2xl border border-white/5 p-6 flex flex-col md:flex-row justify-between gap-4 hover:border-emerald-500/30 transition-all shadow-xl group">
                    <div className="space-y-2">
                      <span className="text-xs bg-slate-800 text-emerald-400 border border-emerald-500/10 px-2.5 py-1 rounded-full font-semibold">
                        {exp.period}
                      </span>
                      <h4 className="text-xl font-bold text-white mt-2">
                        {exp.role} <span className="text-slate-500">at</span> {exp.company}
                      </h4>
                      <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {exp.tech && exp.tech.map((t, idx) => (
                          <span key={idx} className="text-xs bg-slate-800/80 text-slate-400 px-2 py-0.5 rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-start md:self-start gap-1.5 shrink-0">
                      <button 
                        onClick={() => startEditExperience(exp)}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 transition-all"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteItem('experience', exp.id)}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-red-500 hover:text-white text-slate-300 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
                {experience.length === 0 && (
                  <div className="py-16 text-center text-slate-500 glass rounded-2xl border border-dashed border-white/10">
                    No experience records found in `experience.json`. Click "Add New Record" to begin.
                  </div>
                )}
              </div>
            )}

            {/* SKILLS VIEW */}
            {activeTab === 'skills' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map(s => (
                  <div key={s.id} className="glass rounded-2xl border border-white/5 p-6 flex flex-col justify-between hover:border-emerald-500/30 transition-all shadow-xl group">
                    <div>
                      <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-3">
                        <h4 className="font-bold text-white text-lg">
                          {s.category}
                        </h4>
                        <div className="flex items-center gap-1">
                          <button 
                            onClick={() => startEditSkills(s)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 transition-all"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button 
                            onClick={() => deleteItem('skills', s.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-500 hover:text-white text-slate-300 transition-all"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {s.skills && s.skills.map((skill, idx) => (
                          <span key={idx} className="bg-slate-800/80 border border-white/5 text-slate-300 text-xs px-3 py-1.5 rounded-xl font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
                {skills.length === 0 && (
                  <div className="col-span-full py-16 text-center text-slate-500 glass rounded-2xl border border-dashed border-white/10">
                    No skill matrices found in `skills.json`. Click "Add New Record" to begin.
                  </div>
                )}
              </div>
            )}

            {/* MESSAGES VIEW */}
            {activeTab === 'messages' && (
              <div className="space-y-4 max-w-4xl">
                {messages.map(msg => (
                  <div key={msg.id} className="glass rounded-2xl border border-white/5 p-6 flex flex-col hover:border-cyan-500/30 transition-all shadow-xl relative group">
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <div>
                        <h4 className="font-bold text-white text-lg flex items-center gap-2">
                          {msg.name} 
                          <span className="text-slate-500 text-xs font-normal">
                            ({new Date(msg.createdAt).toLocaleString()})
                          </span>
                        </h4>
                        <a href={`mailto:${msg.email}`} className="text-cyan-400 hover:underline text-sm font-medium">
                          {msg.email}
                        </a>
                      </div>
                      <button 
                        onClick={() => deleteItem('messages', msg.id)}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-red-500 hover:text-white text-slate-300 transition-all shrink-0"
                        title="Delete Inquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="bg-slate-950/60 rounded-xl p-4 border border-white/5 text-slate-300 text-sm whitespace-pre-wrap leading-relaxed">
                      {msg.message}
                    </div>
                  </div>
                ))}
                {messages.length === 0 && (
                  <div className="py-16 text-center text-slate-500 glass rounded-2xl border border-dashed border-white/10">
                    Your contact inbox is currently empty.
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
