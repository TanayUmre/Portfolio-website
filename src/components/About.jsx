import React, { useState } from 'react';
import { Award, Terminal, Compass, Clock, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  const [selectedFocusIdx, setSelectedFocusIdx] = useState(0);

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="section-header-left">
          <h2 className="section-title">About & Engineering Focus</h2>
          <p className="section-subtitle">
            Combining algorithmic problem-solving discipline with practical, production-focused web architecture.
          </p>
        </div>

        <div className="about-bento-layout">
          {/* Left Narrative + Interactive Now Matrix */}
          <div className="about-narrative-panel">
            <blockquote className="about-quote">
              "If it's worth writing, it's worth making fast, reliable, and clean."
            </blockquote>

            <p className="about-paragraph">
              I didn't start programming by clicking boilerplate templates. My foundation was forged in <strong>C++ and competitive programming</strong>. Solving over <strong>1,100+ problems on LeetCode</strong> (earning the <strong>Knight badge with an 1870 peak rating</strong>) wired an instinct for time complexity, memory ceilings, and tricky edge cases.
            </p>

            <p className="about-paragraph">
              When I moved into full-stack web development, that same discipline carried over. I gravitated toward <strong>FastAPI and PostgreSQL</strong> for strict Pydantic validation, async performance, and clean Alembic database versioning—paired with responsive <strong>React</strong> frontends that stay snappy.
            </p>

            <p className="about-paragraph">
              Lately I've been shipping AI-integrated products like <strong>JobCurrent</strong> (using Groq LLaMA 3.3 extraction with deterministic eligibility fallbacks) alongside native desktop utilities in <strong>Electron</strong>.
            </p>

            {/* Interactive Now Focus Switcher */}
            <div className="now-panel">
              <div className="now-panel-header">
                <Clock size={15} className="now-icon" aria-hidden="true" />
                <span className="now-title">Current Focus</span>
                <span className="now-hint">Click any item to inspect</span>
              </div>

              <div className="now-tabs" role="tablist" aria-label="Current developer focus">
                {personalInfo.now.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    role="tab"
                    aria-selected={selectedFocusIdx === idx}
                    onClick={() => setSelectedFocusIdx(idx)}
                    className={`now-tab-btn ${selectedFocusIdx === idx ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="now-detail-box" role="tabpanel">
                <span className="now-detail-prefix" aria-hidden="true">&gt;</span>
                <p className="now-detail-text">{personalInfo.now[selectedFocusIdx]?.text}</p>
              </div>
            </div>
          </div>

          {/* Right Bento Highlights with Pointer Spotlight */}
          <div className="about-bento-cards">
            <a
              href={personalInfo.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-tile bento-tile-wide spotlight-card"
              onMouseMove={handleCardPointerMove}
            >
              <div className="bento-tile-top">
                <span className="bento-icon-wrap bento-amber">
                  <Award size={20} aria-hidden="true" />
                </span>
                <span className="bento-ext">
                  Verified Profile <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </div>
              <div className="bento-stat-num tabular-nums">1870 Peak Rating</div>
              <div className="bento-stat-title">LeetCode Knight · Top ~5% Globally</div>
              <p className="bento-stat-desc">
                1,100+ problems solved across Dynamic Programming, Graph Algorithms, Trees, and Binary Search under contest time constraints.
              </p>
            </a>

            <div
              className="bento-tile spotlight-card"
              onMouseMove={handleCardPointerMove}
            >
              <div className="bento-tile-top">
                <span className="bento-icon-wrap bento-emerald">
                  <Terminal size={20} aria-hidden="true" />
                </span>
              </div>
              <div className="bento-stat-num">FastAPI & React</div>
              <div className="bento-stat-title">End-to-End Systems</div>
              <p className="bento-stat-desc">
                Decoupled APIs, Alembic migrations, serverless Neon/Supabase PostgreSQL, and automated GitHub Actions cron workflows.
              </p>
            </div>

            <a
              href="https://github.com/TanayUmre/CP31_SHEET_IN_CPP"
              target="_blank"
              rel="noopener noreferrer"
              className="bento-tile spotlight-card"
              onMouseMove={handleCardPointerMove}
            >
              <div className="bento-tile-top">
                <span className="bento-icon-wrap bento-sky">
                  <Compass size={20} aria-hidden="true" />
                </span>
                <span className="bento-ext">
                  C++ Repo <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </div>
              <div className="bento-stat-num">CP-31 Ladder</div>
              <div className="bento-stat-title">Codeforces & Contest Grit</div>
              <p className="bento-stat-desc">
                Systematic problem-solving across 800–1600+ rating ladders in modern C++ STL.
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
