import React, { useState } from 'react';
import { Cpu, Terminal, Database, Layout, BrainCircuit, CheckCircle2, Layers } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

function getCategoryIcon(category) {
  switch (category) {
    case 'Languages':
      return <Terminal size={17} aria-hidden="true" />;
    case 'Backend & Systems':
      return <Cpu size={17} aria-hidden="true" />;
    case 'Frontend & Desktop':
      return <Layout size={17} aria-hidden="true" />;
    case 'DevOps & Cloud':
      return <Database size={17} aria-hidden="true" />;
    case 'AI & Data Tools':
      return <BrainCircuit size={17} aria-hidden="true" />;
    default:
      return <CheckCircle2 size={17} aria-hidden="true" />;
  }
}

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(
    () => ({ ...skillCategories[1].skills[0], category: skillCategories[1].category })
  );

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header-left">
            <h2 className="section-title">Tools I build with</h2>
            <p className="section-subtitle">
              Select a technology to see where I’ve used it.
            </p>
          </div>
        </div>

        {/* Interactive Selected Skill Context Bar */}
        <div className="skill-inspector-bar" aria-live="polite">
          <div className="skill-inspector-main">
            <Layers size={16} className="inspector-icon" aria-hidden="true" />
            <span className="inspector-name">{selectedSkill.name}</span>
            <span className="inspector-divider" aria-hidden="true">/</span>
            <span className="inspector-level">{selectedSkill.level}</span>
          </div>
          <div className="skill-inspector-used">
            <span className="inspector-label">Applied in:</span>
            {selectedSkill.usedIn.map((proj) => (
              <span key={proj} className="inspector-proj-chip">
                {proj}
              </span>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat) => (
            <div key={cat.category} className="skill-card">
              <div className="skill-card-header">
                <div className="skill-cat-icon">
                  {getCategoryIcon(cat.category)}
                </div>
                <div>
                  <h3 className="skill-cat-title">{cat.category}</h3>
                  <span className="skill-cat-desc">{cat.description}</span>
                </div>
              </div>

              <div className="skill-items-list">
                {cat.skills.map((skill) => {
                  const isActive = selectedSkill.name === skill.name;
                  return (
                    <div key={skill.name}>
                      <button
                        type="button"
                        onClick={() => setSelectedSkill({ ...skill, category: cat.category })}
                        className={`skill-item-btn ${isActive ? 'is-selected' : ''}`}
                        aria-pressed={isActive}
                      >
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level">{skill.level}</span>
                      </button>
                      {isActive && <p className="skill-inline-projects" aria-live="polite">Applied in {skill.usedIn.join(', ')}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
