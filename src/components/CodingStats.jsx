import React, { useState } from 'react';
import {
  ExternalLink,
  Swords,
  Star,
  Target,
  Award,
  ShieldCheck,
  Flame,
  Code2
} from 'lucide-react';
import { codingStats, cpTopics } from '../data/portfolioData';

const PLATFORM_ICONS = {
  leetcode: Swords,
  codechef: Star,
  codeforces: Target,
  atcoder: Award,
  hackerrank: ShieldCheck
};

export default function CodingStats() {
  const [selectedTopic, setSelectedTopic] = useState(cpTopics[0]);

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="section coding-section" id="coding">
      <div className="container">
        <div className="section-header-left">
          <h2 className="section-title">Competitive Programming & Contests</h2>
          <p className="section-subtitle">
            Verified algorithmic profiles honed across hundreds of timed rounds, optimizing runtime and memory bounds.
          </p>
        </div>

        <div className="stats-grid">
          {codingStats.map((item) => {
            const Icon = PLATFORM_ICONS[item.id] || Code2;
            return (
              <a
                key={item.platform}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="stat-card spotlight-card"
                onMouseMove={handleCardPointerMove}
              >
                <div className="stat-card-top">
                  <div className="platform-title-group">
                    <span className="platform-icon-box" style={{ color: item.color }}>
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <span className="platform-name">{item.platform}</span>
                  </div>
                  <span
                    className="platform-badge tabular-nums"
                    style={{ borderColor: item.color, color: item.color }}
                  >
                    {item.badge}
                  </span>
                </div>

                <div className="stat-card-body">
                  <div className="stat-rating tabular-nums" style={{ color: item.color }}>
                    {item.rating}
                  </div>
                  <div className="stat-rank-row">
                    <span className="stat-rank">{item.rank}</span>
                    <span className="stat-percentile">{item.percentile}</span>
                  </div>
                  <p className="stat-detail">{item.detail}</p>
                </div>

                <div className="stat-card-footer">
                  <span className="stat-handle">@{item.handle}</span>
                  <span className="stat-verify-cta">
                    Profile <ExternalLink size={13} aria-hidden="true" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Interactive Algorithmic Focus Strip */}
        <div className="cp-banner">
          <div className="cp-banner-top">
            <div className="cp-banner-content">
              <div className="cp-icon">
                <Flame size={22} aria-hidden="true" />
              </div>
              <div>
                <h3 className="cp-title">Core Algorithms & CP-31 Sheet (C++)</h3>
                <p className="cp-desc">
                  Clean STL implementations covering 800–1600+ Codeforces rating ladders. Select a topic below to inspect focus areas:
                </p>
              </div>
            </div>
            <a
              href="https://github.com/TanayUmre/CP31_SHEET_IN_CPP"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              <span>Solutions Repo</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="cp-topics-bar">
            <div className="cp-topic-pills" role="tablist" aria-label="Algorithmic problem categories">
              {cpTopics.map((topic) => (
                <button
                  key={topic.name}
                  type="button"
                  role="tab"
                  aria-selected={selectedTopic.name === topic.name}
                  onClick={() => setSelectedTopic(topic)}
                  className={`cp-topic-btn ${selectedTopic.name === topic.name ? 'is-active' : ''}`}
                >
                  {topic.name}
                </button>
              ))}
            </div>
            <div className="cp-topic-detail" role="tabpanel">
              <span className="cp-detail-label">Techniques:</span>
              <span className="cp-detail-value">{selectedTopic.count}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
