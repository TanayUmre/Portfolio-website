import { ArrowDown, ArrowUpRight, Command, Mail } from 'lucide-react';
import { GithubIcon } from './Icons';
import { personalInfo, projects } from '../data/portfolioData';
import InteractiveTerminal from './InteractiveTerminal';

export default function Hero({ isDark, toggleTheme, onRollDice, onOpenPalette }) {
  return (
    <section className="hero-section" id="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-two-col">
          <div className="hero-content">
            <h1 className="hero-title" id="hero-title">{personalInfo.name}</h1>
            <p className="hero-role">Full-stack developer<br className="hero-role-break" /> & problem solver.</p>
            <p className="hero-description">
              I build web and desktop tools with FastAPI and React, and solve algorithmic problems in C++.
            </p>

            <div className="hero-cta-group">
              <a href="#projects" className="btn btn-primary">
                View projects <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-outline">
                <Mail size={17} aria-hidden="true" /> Get in touch
              </a>
              <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <GithubIcon size={17} /> GitHub
              </a>
            </div>

            <p className="hero-availability">
              <span className="status-dot" aria-hidden="true" />
              {personalInfo.status}
            </p>
          </div>

          <div className="hero-terminal-col">
            <div className="hero-art" aria-hidden="true">
              <img src="/processor.webp" alt="" fetchPriority="high" width="1200" height="800" />
            </div>
            <InteractiveTerminal isDark={isDark} toggleTheme={toggleTheme} onRollDice={onRollDice} />
          </div>
        </div>

        <div className="hero-telemetry-grid" role="group" aria-label="Quick links">
          <a href="#projects" className="telemetry-cell">
            <span className="telemetry-text">
              <span className="telemetry-val">{projects.length} projects</span>
              <span className="telemetry-label">Web, desktop & applied AI</span>
            </span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <a href="#coding" className="telemetry-cell">
            <span className="telemetry-text">
              <span className="telemetry-val">LeetCode Knight</span>
              <span className="telemetry-label">1870 peak rating</span>
            </span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <button type="button" onClick={onOpenPalette} className="telemetry-cell">
            <span className="telemetry-text">
              <span className="telemetry-val">Command palette</span>
              <span className="telemetry-label"><kbd>Ctrl</kbd> + <kbd>K</kbd></span>
            </span>
            <Command size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
