import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';
import { personalInfo, projects } from '../data/portfolioData';

const TENZIES_THRESHOLD = 3;
const tenziesUrl = projects.find((project) => project.id === 'tenzies-game')?.liveUrl;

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
      text: "Try ‘help’ for a command list. Tab completes partial commands."
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const [diceAttempts, setDiceAttempts] = useState(0);
  const terminalBodyRef = useRef(null);

  const executeCommand = (rawCmd) => {
    const trimmed = rawCmd.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory([]);
      setDiceAttempts(0);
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
            '  dice      - Roll a six-sided die',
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
            '  Codeforces  Pupil  (1315 peak)',
            '  AtCoder     Green  (859 peak)',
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
        setDiceAttempts((attempts) => attempts + 1);
        nextEntries.push({
          type: 'output',
          text: `Rolled a ${rolled}.`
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
    if (e.key === 'Tab' && !e.shiftKey) {
      const val = inputVal.trim().toLowerCase();
      if (!val) return;
      const match = COMMANDS.find((c) => c.startsWith(val));
      if (match && match !== val) {
        e.preventDefault();
        setInputVal(match);
      }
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
    const transcript = terminalBodyRef.current;
    const latestCommand = transcript.children[history.length - 2];
    // Reveal the start of a long reply. Short replies naturally stop at the bottom.
    transcript.scrollTop = latestCommand
      ? latestCommand.offsetTop - transcript.firstElementChild.offsetTop
      : 0;
  }, [history]);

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

      <div className="terminal-output-area">
        <div className="terminal-body" role="log" aria-label="Terminal output" tabIndex={0} ref={terminalBodyRef}>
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
        <div role="status">
          {tenziesUrl && diceAttempts >= TENZIES_THRESHOLD && (
            <p className="terminal-recommendation">
              Enjoy playing with dice? Check out our{' '}
              <a className="terminal-inline-link terminal-tenzies-link" href={tenziesUrl} target="_blank" rel="noopener noreferrer">Tenzies</a>
              {' '}game!
            </p>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="terminal-input-bar">
        <span className="terminal-prompt" aria-hidden="true">$</span>
        <label htmlFor="portfolio-shell-input" className="sr-only">
          Enter terminal command
        </label>
        <input
          id="portfolio-shell-input"
          name="terminal-command"
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command…"
          className="terminal-input"
          autoComplete="off"
          spellCheck={false}
        />
        <button type="submit" className="terminal-submit-btn" aria-label="Run shell command">
          Run <CornerDownLeft size={15} aria-hidden="true" />
        </button>
      </form>

      <div className="terminal-quick-chips" role="group" aria-label="Quick shell commands">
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
