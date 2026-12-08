import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const COMMANDS = [
  'help',
  'whoami',
  'projects',
  'cp',
  'skills',
  'theme',
  'dice',
  'contact',
  'clear'
];

export default function InteractiveTerminal({ isDark, toggleTheme, onRollDice }) {
  const [history, setHistory] = useState([
    {
      type: 'output',
      text: "Tanay's shell ready. Type 'help', press Tab to autocomplete, or click a command below."
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const terminalBodyRef = useRef(null);

  const executeCommand = (rawCmd) => {
    const trimmed = rawCmd.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory([]);
      setInputVal('');
      setCmdHistory((prev) => [rawCmd.trim(), ...prev.slice(0, 19)]);
      setHistoryCursor(-1);
      return;
    }

    const nextEntries = [{ type: 'input', text: `$ ${rawCmd.trim()}` }];

    switch (trimmed) {
      case 'help':
        nextEntries.push({
          type: 'output',
          text: [
            'Available commands:',
            '  whoami    - Background & engineering focus',
            '  projects  - Featured shipped applications',
            '  cp        - Contest ratings (LeetCode, CodeChef, CF)',
            '  skills    - Languages, backend, frontend & AI tools',
            '  theme     - Toggle light / dark color scheme',
            '  dice      - Roll a D6 die (synced with navbar)',
            '  contact   - Email & verified profiles',
            '  clear     - Clear terminal buffer',
            '',
            'Tips: Use Up/Down arrows for history, Tab for autocomplete.'
          ].join('\n')
        });
        break;

      case 'whoami':
      case 'about':
        nextEntries.push({
          type: 'output',
          text: [
            `${personalInfo.name} (@${personalInfo.handle})`,
            `Role:     ${personalInfo.role}`,
            `Focus:    FastAPI · React 19 · PostgreSQL · C++ Algorithms`,
            `Rank:     LeetCode Knight (1870 peak · Top ~5%)`,
            `Location: ${personalInfo.location}`
          ].join('\n')
        });
        break;

      case 'skills':
        nextEntries.push({
          type: 'output',
          text: [
            'Languages:  C++, Python, JavaScript (ES6+), SQL, C',
            'Backend:    FastAPI, PostgreSQL (Neon / Supabase), SQLAlchemy, Alembic, JWT',
            'Frontend:   React 19, Vite, Electron, Modern CSS, Tailwind CSS',
            'DevOps:     GitHub Actions, Render, Vercel, Git, Linux',
            'AI Tools:   Groq API (LLaMA 3.3), Hugging Face, Qwen, Pandas/NumPy'
          ].join('\n')
        });
        break;

      case 'projects':
        nextEntries.push({
          type: 'output',
          text: [
            '1. JobCurrent       — AI Career Engine (FastAPI + React + Supabase + Groq)',
            '2. URLShortner      — Link Analytics + Cron (FastAPI + Neon + Alembic)',
            '3. Chef AI          — Regional Indian Recipes (React + Qwen 2.5 7B)',
            '4. Pomodoro Timer   — Always-on-top Desktop App (Electron + SVG)',
            '5. Tenzies Game     — Accessible React 19 Game (Vercel)'
          ].join('\n'),
          links: [
            { label: 'Jump to Projects', href: '#projects' },
            { label: 'JobCurrent Live', href: 'https://frontend-tawny-psi-86.vercel.app/', external: true }
          ]
        });
        break;

      case 'cp':
        nextEntries.push({
          type: 'output',
          text: [
            'Competitive Programming Ledger:',
            '  LeetCode    Knight (1870 peak · 1100+ solved)',
            '  CodeChef    3-Star (1654 peak)',
            '  Codeforces  Pupil  (1293 peak)',
            '  AtCoder     Brown  (712 peak)',
            '  HackerRank  5-Star C++ & SQL · 4-Star C'
          ].join('\n'),
          links: [
            { label: 'View Contest Cards', href: '#coding' },
            { label: 'LeetCode Profile', href: personalInfo.socials.leetcode, external: true }
          ]
        });
        break;

      case 'theme': {
        const nextMode = isDark ? 'light' : 'dark';
        toggleTheme?.();
        nextEntries.push({
          type: 'output',
          text: `Switched color theme to ${nextMode} mode.`
        });
        break;
      }

      case 'dice': {
        const rolled = onRollDice ? onRollDice() : Math.floor(Math.random() * 6) + 1;
        nextEntries.push({
          type: 'output',
          text: `Rolled D6 -> [ ${rolled} ] (synced with header die).`
        });
        break;
      }

      case 'contact':
        nextEntries.push({
          type: 'output',
          text: `Email:    ${personalInfo.email}\nGitHub:   ${personalInfo.socials.github}\nLinkedIn: ${personalInfo.socials.linkedin}`,
          links: [
            { label: 'Open Contact Form', href: '#contact' },
            { label: 'Send Email', href: `mailto:${personalInfo.email}`, external: true }
          ]
        });
        break;

      default:
        nextEntries.push({
          type: 'error',
          text: `Unknown command '${trimmed}'. Type 'help' to list available commands.`
        });
    }

    setHistory((prev) => [...prev, ...nextEntries]);
    setCmdHistory((prev) => [rawCmd.trim(), ...prev.slice(0, 19)]);
    setHistoryCursor(-1);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const val = inputVal.trim().toLowerCase();
      if (!val) return;
      const match = COMMANDS.find((c) => c.startsWith(val));
      if (match) setInputVal(match);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyCursor + 1, cmdHistory.length - 1);
      setHistoryCursor(nextIdx);
      setInputVal(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInputVal('');
      } else {
        const nextIdx = historyCursor - 1;
        setHistoryCursor(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(inputVal);
  };

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const handleInlineNav = (e, link) => {
    if (!link.external && link.href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="terminal-widget" role="region" aria-label="Interactive developer shell">
      <div className="terminal-header">
        <div className="terminal-dots" aria-hidden="true">
          <span className="dot dot-red"></span>
          <span className="dot dot-yellow"></span>
          <span className="dot dot-green"></span>
        </div>
        <div className="terminal-title">
          <TerminalIcon size={13} aria-hidden="true" />
          <span>tanay@portfolio: ~</span>
        </div>
        <span className="terminal-kbd-hint" aria-hidden="true">Tab · ↑↓</span>
      </div>

      <div className="terminal-body" ref={terminalBodyRef}>
        {history.map((item, idx) => (
          <div key={idx} className={`terminal-line terminal-${item.type}`}>
            <pre>{item.text}</pre>
            {item.links && (
              <div className="terminal-links-row">
                {item.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    onClick={(e) => handleInlineNav(e, link)}
                    className="terminal-inline-link"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="terminal-input-bar">
        <span className="terminal-prompt" aria-hidden="true">$</span>
        <label htmlFor="portfolio-shell-input" className="sr-only">
          Enter terminal command
        </label>
        <input
          id="portfolio-shell-input"
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type 'help', 'cp', 'theme', or 'dice'…"
          className="terminal-input"
          autoComplete="off"
          spellCheck={false}
        />
        <button type="submit" className="terminal-submit-btn" aria-label="Run shell command">
          <CornerDownLeft size={14} aria-hidden="true" />
        </button>
      </form>

      <div className="terminal-quick-chips" role="group" aria-label="Quick shell commands">
        <span className="chips-label">Run:</span>
        {['help', 'projects', 'cp', 'skills', 'theme', 'dice', 'clear'].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="chip-btn"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
