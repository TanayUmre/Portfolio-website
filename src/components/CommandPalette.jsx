import React, { useState, useEffect, useLayoutEffect, useRef, useMemo } from 'react';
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
  const [copyError, setCopyError] = useState(false);
  const dialogRef = useRef(null);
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
          document.querySelector('#about')?.scrollIntoView();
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
          document.querySelector('#coding')?.scrollIntoView();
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
          document.querySelector('#projects')?.scrollIntoView();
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
          document.querySelector('#skills')?.scrollIntoView();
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
          document.querySelector('#contact')?.scrollIntoView();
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
        run: async () => {
          setCopyError(false);
          try {
            await navigator.clipboard.writeText(personalInfo.email);
            setCopiedEmail(true);
          } catch {
            setCopyError(true);
          }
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
          document.querySelector('#hero')?.scrollIntoView();
          setTimeout(() => {
            document.querySelector('#portfolio-shell-input')?.focus({ preventScroll: true });
          }, 0);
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

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    inputRef.current.focus();
    return () => dialog.close();
  }, []);

  useEffect(() => {
    if (!copiedEmail) return;
    const timer = setTimeout(onClose, 650);
    return () => clearTimeout(timer);
  }, [copiedEmail, onClose]);

  const handleInputKeyDown = (event) => {
    if (event.nativeEvent.isComposing || !filtered.length) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const nextIndex = (activeIndex + step + filtered.length) % filtered.length;
      setSelectedIndex(nextIndex);
      document.getElementById(`palette-${filtered[nextIndex].id}`)?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Enter') {
      event.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="cmd-backdrop"
      aria-label="Command palette"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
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
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-controls="command-options"
            aria-activedescendant={filtered[activeIndex] ? `palette-${filtered[activeIndex].id}` : undefined}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            name="command"
            placeholder="Search commands…"
            className="cmd-input"
            autoComplete="off"
            spellCheck={false}
            onKeyDown={handleInputKeyDown}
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
            <div className="cmd-empty" role="status">
              No matching commands for “{query}”. Try “projects”, “theme”, or “leetcode”.
            </div>
          ) : null}
          <ul id="command-options" className="cmd-list" role="listbox" aria-label="Command options">
            {filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <li key={item.id} id={`palette-${item.id}`} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    tabIndex={-1}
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
          {copyError && <p className="cmd-empty" role="status">Copy failed. You can copy {personalInfo.email} manually.</p>}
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
    </dialog>
  );
}
