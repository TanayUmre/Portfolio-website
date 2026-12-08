import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  X,
  ArrowRight,
  ExternalLink,
  Sun,
  Moon,
  Copy,
  Check,
  Terminal,
  Dices,
  Trophy,
  Layers,
  Cpu,
  Mail,
  User
} from 'lucide-react';
import { personalInfo, projects } from '../data/portfolioData';

export default function CommandPalette({ onClose, isDark, toggleTheme, onRollDice }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const items = [
      {
        id: 'nav-about',
        group: 'Navigate',
        label: 'About & Current Focus',
        hint: '#about',
        icon: User,
        run: () => {
          document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        }
      },
      {
        id: 'nav-coding',
        group: 'Navigate',
        label: 'Competitive Programming Ratings',
        hint: '#coding',
        icon: Trophy,
        run: () => {
          document.querySelector('#coding')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        }
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Featured Projects & Case Studies',
        hint: '#projects',
        icon: Layers,
        run: () => {
          document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        }
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Tech Stack Matrix',
        hint: '#skills',
        icon: Cpu,
        run: () => {
          document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        }
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact & Social Links',
        hint: '#contact',
        icon: Mail,
        run: () => {
          document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        }
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Theme',
        icon: isDark ? Sun : Moon,
        run: () => {
          toggleTheme();
          onClose();
        }
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: copiedEmail ? 'Copied tanayumre@gmail.com' : 'Copy Email Address',
        hint: personalInfo.email,
        icon: copiedEmail ? Check : Copy,
        run: () => {
          navigator.clipboard?.writeText(personalInfo.email);
          setCopiedEmail(true);
          setTimeout(() => {
            setCopiedEmail(false);
            onClose();
          }, 650);
        }
      },
      {
        id: 'action-dice',
        group: 'Actions',
        label: 'Roll D6 Die (Tenzies Homage)',
        hint: 'Easter Egg',
        icon: Dices,
        run: () => {
          onRollDice?.();
          onClose();
        }
      },
      {
        id: 'action-terminal',
        group: 'Actions',
        label: 'Focus Interactive Shell',
        hint: 'Hero Shell',
        icon: Terminal,
        run: () => {
          onClose();
          document.querySelector('#hero')?.scrollIntoView({ behavior: 'smooth' });
          setTimeout(() => {
            document.querySelector('#portfolio-shell-input')?.focus();
          }, 250);
        }
      }
    ];

    projects.forEach((p) => {
      if (p.liveUrl) {
        items.push({
          id: `live-${p.id}`,
          group: 'Live Deployments',
          label: `Open Live App: ${p.title.split(' — ')[0]}`,
          hint: 'External',
          icon: ExternalLink,
          run: () => {
            window.open(p.liveUrl, '_blank', 'noopener,noreferrer');
            onClose();
          }
        });
      }
    });

    items.push({
      id: 'ext-leetcode',
      group: 'Profiles',
      label: 'LeetCode Profile (Knight · 1870)',
      hint: 'TANAY_UMRE',
      icon: ExternalLink,
      run: () => {
        window.open(personalInfo.socials.leetcode, '_blank', 'noopener,noreferrer');
        onClose();
      }
    });

    items.push({
      id: 'ext-github',
      group: 'Profiles',
      label: 'GitHub Profile (@TanayUmre)',
      hint: 'Repositories',
      icon: ExternalLink,
      run: () => {
        window.open(personalInfo.socials.github, '_blank', 'noopener,noreferrer');
        onClose();
      }
    });

    return items;
  }, [isDark, copiedEmail, toggleTheme, onClose, onRollDice]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const activeIndex = selectedIndex < filtered.length ? selectedIndex : 0;

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filtered, activeIndex, onClose]);

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-dialog">
        <div className="cmd-search-row">
          <Search size={17} className="cmd-search-icon" aria-hidden="true" />
          <label htmlFor="cmd-palette-input" className="sr-only">
            Search commands, projects, and sections
          </label>
          <input
            id="cmd-palette-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to project, section, or action…"
            className="cmd-input"
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="button"
            onClick={onClose}
            className="cmd-close-btn"
            aria-label="Close command palette"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="cmd-results">
          {filtered.length === 0 ? (
            <div className="cmd-empty">
              No matching commands for “{query}”. Try “projects”, “theme”, or “leetcode”.
            </div>
          ) : (
            <ul className="cmd-list" role="listbox" aria-label="Command options">
              {filtered.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      className={`cmd-item ${isSelected ? 'selected' : ''}`}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                    >
                      <Icon size={15} className="cmd-item-icon" aria-hidden="true" />
                      <span className="cmd-item-label">{item.label}</span>
                      <span className="cmd-item-meta">{item.hint}</span>
                      {isSelected && <ArrowRight size={14} className="cmd-item-arrow" aria-hidden="true" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="cmd-footer">
          <span>
            <kbd>↑↓</kbd> Navigate
          </span>
          <span>
            <kbd>↵</kbd> Execute
          </span>
          <span>
            <kbd>Esc</kbd> Close
          </span>
        </div>
      </div>
    </div>
  );
}
