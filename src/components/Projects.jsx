import React, { useState, startTransition, ViewTransition } from 'react';
import {
  ExternalLink,
  Sparkles,
  Server,
  Info,
  GitBranch,
  BookOpen,
  ListChecks,
  ArrowRight
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects } from '../data/portfolioData';

const FILTER_TABS = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack & Backend' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'frontend', label: 'Frontend & UI' },
  { id: 'desktop', label: 'Desktop & Tools' }
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [cardTabs, setCardTabs] = useState({});

  const handleFilterChange = (tabId) => {
    if (tabId === activeFilter) return;
    startTransition(() => {
      setActiveFilter(tabId);
    });
  };

  const setCardTab = (projectId, tabName) => {
    setCardTabs((prev) => ({ ...prev, [projectId]: tabName }));
  };

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter(
          (p) => p.category === activeFilter || p.categories?.includes(activeFilter)
        );

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header-left">
            <h2 className="section-title">Featured Builds & Case Studies</h2>
            <p className="section-subtitle">
              Switch between Overview, Backstory, and System Pipeline inside any card to inspect how each project is built.
            </p>
          </div>
          <div className="project-count-pill tabular-nums" aria-live="polite">
            Showing {filteredProjects.length} of {projects.length}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === tab.id}
              onClick={() => handleFilterChange(tab.id)}
              className={`filter-btn ${activeFilter === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid with React 19 ViewTransitions */}
        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const activeTab = cardTabs[project.id] || 'overview';

            return (
              <ViewTransition key={project.id} enter="fade-in" exit="fade-out">
                <article
                  className={`project-card spotlight-card ${
                    project.featured ? 'featured-project-card' : ''
                  }`}
                  onMouseMove={handleCardPointerMove}
                >
                  <div className="project-card-header">
                    {(project.featured || project.badge) && (
                      <div className="project-badges-row">
                        {project.featured && (
                          <span className="featured-badge">
                            <Sparkles size={12} aria-hidden="true" />
                            <span>Featured Build</span>
                          </span>
                        )}
                        {project.badge && (
                          <span className="vibe-badge">
                            <Sparkles size={12} aria-hidden="true" />
                            <span>{project.badge}</span>
                          </span>
                        )}
                      </div>
                    )}
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-tagline">{project.tagline}</p>
                  </div>

                  <div className="project-tags">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Interactive Card Mode Switcher */}
                  <div className="card-mode-tabs" role="tablist" aria-label={`${project.title} details`}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'overview'}
                      onClick={() => setCardTab(project.id, 'overview')}
                      className={`card-mode-btn ${activeTab === 'overview' ? 'is-active' : ''}`}
                    >
                      <ListChecks size={13} aria-hidden="true" />
                      <span>Highlights</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'story'}
                      onClick={() => setCardTab(project.id, 'story')}
                      className={`card-mode-btn ${activeTab === 'story' ? 'is-active' : ''}`}
                    >
                      <BookOpen size={13} aria-hidden="true" />
                      <span>Backstory</span>
                    </button>
                    {project.pipeline && (
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'pipeline'}
                        onClick={() => setCardTab(project.id, 'pipeline')}
                        className={`card-mode-btn ${activeTab === 'pipeline' ? 'is-active' : ''}`}
                      >
                        <GitBranch size={13} aria-hidden="true" />
                        <span>Pipeline</span>
                      </button>
                    )}
                  </div>

                  {/* Tab Panels */}
                  <div className="card-mode-panel" role="tabpanel">
                    {activeTab === 'overview' && (
                      <div className="project-highlights">
                        <ul>
                          {project.highlights.map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {activeTab === 'story' && (
                      <div className="project-story-box">
                        <p className="project-story-text">{project.story}</p>
                      </div>
                    )}

                    {activeTab === 'pipeline' && project.pipeline && (
                      <div className="project-pipeline-box">
                        <ol className="pipeline-steps">
                          {project.pipeline.map((node, idx) => (
                            <li key={node.step} className="pipeline-node">
                              <span className="pipeline-step-index tabular-nums">
                                {idx + 1}
                              </span>
                              <div className="pipeline-node-text">
                                <span className="pipeline-node-title">{node.step}</span>
                                <span className="pipeline-node-detail">{node.detail}</span>
                              </div>
                              {idx < project.pipeline.length - 1 && (
                                <ArrowRight size={12} className="pipeline-arrow" aria-hidden="true" />
                              )}
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>

                  {project.demoNote && (
                    <div className="demo-note">
                      <Info size={14} aria-hidden="true" />
                      <span>{project.demoNote}</span>
                    </div>
                  )}

                  <div className="project-actions">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <span className="live-dot" aria-hidden="true"></span>
                        <span>Live App</span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}

                    {project.apiUrl && (
                      <a
                        href={project.apiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm"
                      >
                        <Server size={14} aria-hidden="true" />
                        <span>API Docs</span>
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        <GithubIcon size={15} />
                        <span>Source</span>
                      </a>
                    )}
                  </div>
                </article>
              </ViewTransition>
            );
          })}
        </div>
      </div>
    </section>
  );
}
