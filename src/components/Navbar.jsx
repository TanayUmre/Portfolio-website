import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Command, ArrowUpRight } from 'lucide-react';
import { DiceFaceIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Navbar({
  isDark,
  toggleTheme,
  onOpenPalette,
  diceValue,
  isRolling,
  onRollDice
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', 'about', 'coding', 'projects', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { id: 'projects', name: 'Projects', href: '#projects' },
    { id: 'about', name: 'About', href: '#about' },
    { id: 'coding', name: 'Competitive Programming', href: '#coding' },
    { id: 'skills', name: 'Stack', href: '#skills' },
    { id: 'contact', name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    setMobileMenuOpen(false);
    setActiveSection(href.slice(1));
  };

  const hasResumeUrl = personalInfo.resumeUrl && personalInfo.resumeUrl !== '#';

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header
        className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}
        style={{ viewTransitionName: 'persistent-nav' }}
      >
        <div className="container nav-content">
          <a href="#hero" className="nav-logo" onClick={(e) => handleNavClick(e, '#hero')}>
            <span className="logo-mark" aria-hidden="true">TU</span>
            <span className="logo-name">Tanay Umre</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Primary navigation">
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    aria-current={activeSection === link.id ? 'location' : undefined}
                    className={`nav-link ${activeSection === link.id ? 'is-active' : ''}`}
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-actions">
              <button
                type="button"
                onClick={onOpenPalette}
                className="nav-kbd-btn"
                title="Open command palette (Ctrl+K)"
                aria-label="Open command palette"
              >
                <Command size={14} aria-hidden="true" />
                <span>Quick Jump</span>
                <kbd>Ctrl K</kbd>
              </button>

              <button
                type="button"
                onClick={onRollDice}
                className={`nav-dice-btn ${isRolling ? 'rolling' : ''}`}
                title="Roll D6 die (homage to Tenzies)"
                aria-label={`Roll die, current face ${diceValue}`}
              >
                <DiceFaceIcon value={diceValue} size={16} />
                <span className="dice-readout">{diceValue}</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="theme-toggle-btn"
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
              </button>

              {hasResumeUrl ? (
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <span>Resume</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="btn btn-primary btn-sm"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </nav>

          {/* Mobile controls */}
          <div className="mobile-controls">
            <button
              type="button"
              onClick={onOpenPalette}
              className="theme-toggle-btn"
              aria-label="Open command palette"
            >
              <Command size={17} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onRollDice}
              className={`nav-dice-btn ${isRolling ? 'rolling' : ''}`}
              aria-label={`Roll die, current face ${diceValue}`}
            >
              <DiceFaceIcon value={diceValue} size={16} />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="mobile-menu-btn"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileMenuOpen ? 'mobile-navigation' : undefined}
            >
              {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav className="mobile-drawer" id="mobile-navigation" aria-label="Mobile navigation">
            <ul className="mobile-nav-links">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    aria-current={activeSection === link.id ? 'location' : undefined}
                    className={`mobile-nav-link ${activeSection === link.id ? 'is-active' : ''}`}
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={hasResumeUrl ? personalInfo.resumeUrl : '#contact'}
                  target={hasResumeUrl ? '_blank' : undefined}
                  rel={hasResumeUrl ? 'noopener noreferrer' : undefined}
                  onClick={!hasResumeUrl ? (e) => handleNavClick(e, '#contact') : undefined}
                  className="btn btn-primary mobile-resume-btn"
                >
                  <span>{hasResumeUrl ? 'Open Resume' : 'Get in Touch'}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
