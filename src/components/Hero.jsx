import React from 'react';
import { ArrowRight, Mail, Award, Terminal, Command } from 'lucide-react';
import { GithubIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';
import InteractiveTerminal from './InteractiveTerminal';

export default function Hero({ isDark, toggleTheme, onRollDice, onOpenPalette }) {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section" id="hero">
      <div className="hero-grid-overlay" aria-hidden="true"></div>

      <div className="container hero-container">
        <div className="hero-two-col">
          {/* Left Column: Direct Intro */}
          <div className="hero-content">
            <div className="status-badge">
              <span className="status-dot" aria-hidden="true"></span>
              <span>{personalInfo.status}</span>
            </div>

            <h1 className="hero-title">
              Tanay Umre
            </h1>

            <p className="hero-role">
              <span className="role-prefix" aria-hidden="true">&gt;_</span>
              {personalInfo.role}
            </p>

            <p className="hero-description">
              {personalInfo.tagline}
            </p>

            <div className="hero-cta-group">
              <button
                type="button"
                onClick={() => scrollTo('#projects')}
                className="btn btn-primary"
              >
                <span>Explore Builds</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="btn btn-outline"
              >
                <Mail size={17} aria-hidden="true" />
                <span>Contact Me</span>
              </button>

              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <GithubIcon size={17} />
                <span>GitHub</span>
              </a>
            </div>

            {/* Interactive Telemetry Control Bar */}
            <div className="hero-telemetry-grid" role="group" aria-label="Quick highlights">
              <button
                type="button"
                onClick={() => scrollTo('#coding')}
                className="telemetry-cell"
              >
                <div className="telemetry-icon telemetry-amber">
                  <Award size={18} aria-hidden="true" />
                </div>
                <div className="telemetry-text">
                  <span className="telemetry-val tabular-nums">1870 · Knight</span>
                  <span className="telemetry-label">LeetCode Top ~5%</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#projects')}
                className="telemetry-cell"
              >
                <div className="telemetry-icon telemetry-emerald">
                  <Terminal size={18} aria-hidden="true" />
                </div>
                <div className="telemetry-text">
                  <span className="telemetry-val">FastAPI + React</span>
                  <span className="telemetry-label">7+ Shipped Builds</span>
                </div>
              </button>

              <button
                type="button"
                onClick={onOpenPalette}
                className="telemetry-cell"
              >
                <div className="telemetry-icon telemetry-sky">
                  <Command size={18} aria-hidden="true" />
                </div>
                <div className="telemetry-text">
                  <span className="telemetry-val">Press Ctrl+K</span>
                  <span className="telemetry-label">Quick Command Menu</span>
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Shell */}
          <div className="hero-terminal-col">
            <InteractiveTerminal
              isDark={isDark}
              toggleTheme={toggleTheme}
              onRollDice={onRollDice}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
