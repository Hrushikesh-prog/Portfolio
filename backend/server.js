import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import jwt from 'jsonwebtoken';
import { authMiddleware } from './middleware/auth.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'antigravity-secret-key-2026';
const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS || 'admin';

app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');

// Helper to read JSON files
async function readDataFile(filename) {
  const filePath = path.join(DATA_DIR, filename);
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      await fs.writeFile(filePath, '[]');
      return [];
    }
    throw error;
  }
}

// Helper to write JSON files
async function writeDataFile(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// Auth Routes
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '2h' });
    return res.json({ success: true, token });
  }
  return res.status(401).json({ error: 'Invalid username or password' });
});

app.get('/api/auth/verify', authMiddleware, (req, res) => {
  res.json({ success: true, user: req.user });
});

// Projects API
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await readDataFile('projects.json');
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/projects', authMiddleware, async (req, res) => {
  try {
    const projects = await readDataFile('projects.json');
    const newProject = { id: `project-${Date.now()}`, ...req.body };
    projects.push(newProject);
    await writeDataFile('projects.json', projects);
    res.status(201).json(newProject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/projects/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const projects = await readDataFile('projects.json');
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) return res.status(404).json({ error: 'Project not found' });
    
    projects[index] = { ...projects[index], ...req.body, id };
    await writeDataFile('projects.json', projects);
    res.json(projects[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/projects/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    let projects = await readDataFile('projects.json');
    const filtered = projects.filter(p => p.id !== id);
    if (projects.length === filtered.length) {
      return res.status(404).json({ error: 'Project not found' });
    }
    await writeDataFile('projects.json', filtered);
    res.json({ success: true, message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Experience API
app.get('/api/experience', async (req, res) => {
  try {
    const experience = await readDataFile('experience.json');
    res.json(experience);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/experience', authMiddleware, async (req, res) => {
  try {
    const experience = await readDataFile('experience.json');
    const newExp = { id: `exp-${Date.now()}`, ...req.body };
    experience.push(newExp);
    await writeDataFile('experience.json', experience);
    res.status(201).json(newExp);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/experience/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const experience = await readDataFile('experience.json');
    const index = experience.findIndex(e => e.id === id);
    if (index === -1) return res.status(404).json({ error: 'Experience not found' });
    
    experience[index] = { ...experience[index], ...req.body, id };
    await writeDataFile('experience.json', experience);
    res.json(experience[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/experience/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    let experience = await readDataFile('experience.json');
    const filtered = experience.filter(e => e.id !== id);
    if (experience.length === filtered.length) {
      return res.status(404).json({ error: 'Experience not found' });
    }
    await writeDataFile('experience.json', filtered);
    res.json({ success: true, message: 'Experience deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Skills API
app.get('/api/skills', async (req, res) => {
  try {
    const skills = await readDataFile('skills.json');
    res.json(skills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/skills', authMiddleware, async (req, res) => {
  try {
    const skills = await readDataFile('skills.json');
    const newSkillCategory = { id: `skill-${Date.now()}`, ...req.body };
    skills.push(newSkillCategory);
    await writeDataFile('skills.json', skills);
    res.status(201).json(newSkillCategory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/skills/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const skills = await readDataFile('skills.json');
    const index = skills.findIndex(s => s.id === id);
    if (index === -1) return res.status(404).json({ error: 'Skill category not found' });
    
    skills[index] = { ...skills[index], ...req.body, id };
    await writeDataFile('skills.json', skills);
    res.json(skills[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/skills/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    let skills = await readDataFile('skills.json');
    const filtered = skills.filter(s => s.id !== id);
    if (skills.length === filtered.length) {
      return res.status(404).json({ error: 'Skill category not found' });
    }
    await writeDataFile('skills.json', filtered);
    res.json({ success: true, message: 'Skill category deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Achievements API
app.get('/api/achievements', async (req, res) => {
  try {
    const achievements = await readDataFile('achievements.json');
    res.json(achievements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/achievements', authMiddleware, async (req, res) => {
  try {
    const achievements = await readDataFile('achievements.json');
    const newAch = { id: `ach-${Date.now()}`, ...req.body };
    achievements.push(newAch);
    await writeDataFile('achievements.json', achievements);
    res.status(201).json(newAch);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/achievements/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const achievements = await readDataFile('achievements.json');
    const index = achievements.findIndex(a => a.id === id);
    if (index === -1) return res.status(404).json({ error: 'Achievement not found' });
    
    achievements[index] = { ...achievements[index], ...req.body, id };
    await writeDataFile('achievements.json', achievements);
    res.json(achievements[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/achievements/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    let achievements = await readDataFile('achievements.json');
    const filtered = achievements.filter(a => a.id !== id);
    if (achievements.length === filtered.length) {
      return res.status(404).json({ error: 'Achievement not found' });
    }
    await writeDataFile('achievements.json', filtered);
    res.json({ success: true, message: 'Achievement deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Messages API
app.post('/api/messages', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const messages = await readDataFile('messages.json');
    const newMsg = {
      id: `msg-${Date.now()}`,
      name,
      email,
      message,
      createdAt: new Date().toISOString()
    };
    messages.push(newMsg);
    await writeDataFile('messages.json', messages);
    res.status(201).json(newMsg);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/messages', authMiddleware, async (req, res) => {
  try {
    const messages = await readDataFile('messages.json');
    messages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/messages/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    let messages = await readDataFile('messages.json');
    const filtered = messages.filter(m => m.id !== id);
    if (messages.length === filtered.length) {
      return res.status(404).json({ error: 'Message not found' });
    }
    await writeDataFile('messages.json', filtered);
    res.json({ success: true, message: 'Message deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Chat / AI Assistant API
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const projects = await readDataFile('projects.json');
    const experience = await readDataFile('experience.json');
    const skills = await readDataFile('skills.json');
    const achievements = await readDataFile('achievements.json');

    const context = `
You are HARU Bot, the futuristic interactive mascot and AI assistant for V Lakshmi Hrushikesh.
Hrushikesh is a Full-Stack & AI Software Engineer.

Here is Hrushikesh's profile data:
- Name: V Lakshmi Hrushikesh
- Education: B.Tech in Computer Science Engineering (specialization in AI & ML) from VIT-AP University. Intermediate (MPC) from Sri Chaitanya Jr College, Vijayawada.
- Skills: ${JSON.stringify(skills)}
- Work Experience: ${JSON.stringify(experience)}
- Projects built: ${JSON.stringify(projects)}
- Achievements: ${JSON.stringify(achievements)}
- Certifications portfolio: https://drive.google.com/drive/folders/10NsRgEE-ugCU-5_kG_v01NcQBmx0Snlc?usp=drive_link

Guidelines:
1. Act as HARU Bot. Keep your tone helpful, technical, geeky, and concise (under 2-3 sentences).
2. Answer questions accurately based on Hrushikesh's data. If someone asks for details, highlight his projects, skills, or experience.
3. Be friendly and conversational. Use robot emojis where appropriate (🤖, ⚡, 🚀, 🛸).
`;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Local fallback in case the API key is not configured yet
      let reply = "Beep boop! My Gemini AI relays are operating in offline mode. ";
      const msgLower = message.toLowerCase();
      if (msgLower.includes('project') || msgLower.includes('work')) {
        reply += `I know Hrushikesh has built projects like: ${projects.map(p => p.title).join(', ')}.`;
      } else if (msgLower.includes('skill') || msgLower.includes('tech') || msgLower.includes('language')) {
        reply += `He is skilled in Python, JavaScript, React, Node, Machine Learning, and GCP.`;
      } else if (msgLower.includes('experience') || msgLower.includes('job')) {
        reply += `He has software development experience and won a design-a-thon!`;
      } else {
        reply += `I am V.L.H's assistant. Ask me about his projects, skills, or educational history!`;
      }
      return res.json({ reply });
    }

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${context}\n\nUser Question: ${message}\nAnswer:`
              }
            ]
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API responded with status ${response.status}`);
    }

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Beep... connection interrupted. Try asking again!";
    res.json({ reply });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
