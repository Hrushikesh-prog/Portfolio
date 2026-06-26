import React, { useState, useEffect, useRef } from 'react';
import { Send, Loader } from 'lucide-react';

const messages = [
  "👋 Hey there! I'm HARU Bot!",
  "🚀 Check out my projects!",
  "⚡ Powered by GCP + Gemini AI",
  "🎨 Want to collaborate?",
  "🏆 Design-a-thon winner here!",
  "💻 Full-Stack + AI Engineer",
  "🌌 Zero-G mode is ON! 🛸",
  "📩 Say hi via the contact form!",
  "🎓 Final year @ VIT-AP",
  "🔍 Click me to chat with V.L.H's AI!",
];

function FloatingBot({ isGravitySuspended = true }) {
  const [visible, setVisible] = useState(true);
  const [speech, setSpeech] = useState(null);
  const [msgIndex, setMsgIndex] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // Position coordinates tracking the cursor
  const [position, setPosition] = useState({ x: window.innerWidth - 100, y: window.innerHeight - 150 });
  const positionRef = useRef({ x: window.innerWidth - 100, y: window.innerHeight - 150 });

  useEffect(() => {
    let targetX = window.innerWidth - 100;
    let targetY = isGravitySuspended ? window.innerHeight - 150 : 100;
    let currentX = positionRef.current.x;
    let currentY = positionRef.current.y;
    let animationFrameId;

    const handleMouseMove = (e) => {
      // Offset a bit so it floats near but not directly under the cursor point
      targetX = e.clientX + 35;
      if (isGravitySuspended) {
        targetY = e.clientY + 35;
      } else {
        // Below the navbar (around 100px from top)
        targetY = 100;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const updatePosition = () => {
      // Move slowly towards the target (reduced speed to 0.015 for extra smooth slow glide)
      currentX += (targetX - currentX) * 0.015;
      currentY += (targetY - currentY) * 0.015;
      
      // Keep inside bounds
      const clampedX = Math.max(50, Math.min(window.innerWidth - 50, currentX));
      const clampedY = Math.max(50, Math.min(window.innerHeight - 50, currentY));
      
      positionRef.current = { x: clampedX, y: clampedY };
      setPosition({ x: clampedX, y: clampedY });
      animationFrameId = requestAnimationFrame(updatePosition);
    };

    updatePosition();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isGravitySuspended]);

  // Rotate messages automatically when chat is closed
  useEffect(() => {
    if (chatOpen) return;
    
    const interval = setInterval(() => {
      setMsgIndex(prev => (prev + 1) % messages.length);
      setSpeech(messages[msgIndex]);
      setTimeout(() => setSpeech(null), 4500);
    }, 10000);

    // Initial message
    const init = setTimeout(() => {
      setSpeech(messages[0]);
      setTimeout(() => setSpeech(null), 4500);
    }, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(init);
    };
  }, [msgIndex, chatOpen]);

  const handleBotClick = () => {
    setChatOpen(!chatOpen);
    if (!chatOpen) {
      setSpeech("Hello! Ask me any question about Hrushikesh's projects, experience, or skills. I'll connect to Gemini!");
    } else {
      setSpeech(null);
    }
  };

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = chatInput;
    setChatInput('');
    setSpeech(`Thinking: "${userMessage}"`);
    setChatLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      });
      const data = await res.json();
      setSpeech(data.reply || "Beep... could not parse response.");
    } catch (err) {
      setSpeech("Error connecting to Gemini. AI relays are offline.");
    } finally {
      setChatLoading(false);
    }
  };

  if (!visible) return null;

  return (
    <div 
      className="bot-container select-none" 
      onClick={handleBotClick} 
      title="Click me to chat!"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        position: 'fixed',
        transform: 'translate(-50%, -50%)',
        animation: 'none',
        zIndex: 9999
      }}
    >
      {/* Speech / Chat Bubble */}
      {speech && (
        <div 
          className="bot-speech" 
          key={speech}
          onClick={(e) => e.stopPropagation()} // Prevent clicking speech bubble from toggling chat window
          style={{ width: '240px', minHeight: '60px' }}
        >
          <div className="text-xs leading-relaxed">{speech}</div>
          
          {chatOpen && (
            <form onSubmit={handleChatSubmit} className="mt-2.5 flex items-center gap-1">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask me anything..."
                disabled={chatLoading}
                className="flex-1 bg-slate-900/80 dark:bg-slate-950/90 border border-emerald-500/30 text-emerald-400 text-xs rounded-lg px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-emerald-500/60"
              />
              <button 
                type="submit" 
                disabled={chatLoading}
                className="p-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors disabled:opacity-50"
              >
                {chatLoading ? (
                  <Loader className="w-3 h-3 animate-spin" />
                ) : (
                  <Send className="w-3 h-3" />
                )}
              </button>
            </form>
          )}
        </div>
      )}

      {/* Robot SVG */}
      <div className="bot-body">
        <svg
          width="60"
          height="72"
          viewBox="0 0 60 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="HARU Bot mascot"
        >
          {/* Antenna */}
          <line x1="30" y1="8" x2="30" y2="0" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="30" cy="0" r="3.5" className="bot-antenna-dot" fill="#10b981" />

          {/* Head */}
          <rect x="10" y="8" width="40" height="32" rx="10" fill="#0d1826" stroke="#10b981" strokeWidth="1.5" />

          {/* Face plate */}
          <rect x="14" y="12" width="32" height="22" rx="6" fill="#091220" />

          {/* Left Eye */}
          <rect x="17" y="17" width="10" height="10" rx="3" fill="#10b981" className="bot-eye" />
          <rect x="19" y="19" width="4" height="4" rx="1.5" fill="#050c1a" />
          {/* Eye shine */}
          <circle cx="21" cy="20" r="1" fill="white" opacity="0.8" />

          {/* Right Eye */}
          <rect x="33" y="17" width="10" height="10" rx="3" fill="#06b6d4" className="bot-eye bot-eye-r" />
          <rect x="35" y="19" width="4" height="4" rx="1.5" fill="#050c1a" />
          <circle cx="37" cy="20" r="1" fill="white" opacity="0.8" />

          {/* Mouth */}
          <path d="M20 31 Q30 36 40 31" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" fill="none" />

          {/* Ears */}
          <rect x="3" y="16" width="7" height="16" rx="3.5" fill="#0d1826" stroke="#10b981" strokeWidth="1.2" />
          <rect x="5" y="21" width="3" height="6" rx="1.5" fill="#10b981" opacity="0.7" />
          <rect x="50" y="16" width="7" height="16" rx="3.5" fill="#0d1826" stroke="#10b981" strokeWidth="1.2" />
          <rect x="52" y="21" width="3" height="6" rx="1.5" fill="#06b6d4" opacity="0.7" />

          {/* Neck */}
          <rect x="24" y="40" width="12" height="5" rx="2" fill="#0d1826" stroke="#10b981" strokeWidth="1" />

          {/* Body */}
          <rect x="8" y="45" width="44" height="24" rx="10" fill="#0d1826" stroke="#10b981" strokeWidth="1.5" />

          {/* Body detail - chest plate */}
          <rect x="14" y="49" width="32" height="14" rx="5" fill="#091220" />
          {/* Status light */}
          <circle cx="30" cy="56" r="4" fill="#10b981" opacity="0.3" />
          <circle cx="30" cy="56" r="2.5" fill="#10b981" className="bot-antenna-dot" />

          {/* Side buttons */}
          <circle cx="19" cy="56" r="2.5" fill="#06b6d4" opacity="0.7" />
          <circle cx="41" cy="56" r="2.5" fill="#8b5cf6" opacity="0.7" />

          {/* Feet */}
          <rect x="12" y="67" width="14" height="5" rx="2.5" fill="#0d1826" stroke="#10b981" strokeWidth="1.2" />
          <rect x="34" y="67" width="14" height="5" rx="2.5" fill="#0d1826" stroke="#06b6d4" strokeWidth="1.2" />

          {/* Glow underneath */}
          <ellipse cx="30" cy="71" rx="18" ry="3" fill="#10b981" opacity="0.12" />
        </svg>
      </div>

      {/* Close button */}
      <button
        onClick={(e) => { e.stopPropagation(); setVisible(false); }}
        className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-800 border border-slate-600 text-slate-400 hover:text-white hover:bg-red-500 transition-all flex items-center justify-center text-[10px] font-bold leading-none"
        title="Hide bot"
        style={{ zIndex: 1 }}
      >
        ×
      </button>
    </div>
  );
}

export default FloatingBot;
