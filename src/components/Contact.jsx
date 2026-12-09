import React, { useEffect, useRef, useState } from 'react';
import { Mail, Copy, Check, Send, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('idle');
  const copyTimer = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const handleCopyEmail = async () => {
    clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopyStatus('copied');
      copyTimer.current = setTimeout(() => setCopyStatus('idle'), 2500);
    } catch {
      setCopyStatus('error');
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      formData.subject || 'Portfolio Inquiry'
    )}&body=${encodeURIComponent(
      `Hi Tanay,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-header-left">
          <h2 className="section-title">Let’s talk</h2>
          <p className="section-subtitle">
            Open to engineering internships, full-time software roles, and collaborative technical builds.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Links & Email */}
          <div className="contact-info-col">
            <div className="email-card">
              <div className="email-card-icon">
                <Mail size={20} aria-hidden="true" />
              </div>
              <div className="email-card-body">
                <span className="email-label">Direct Email</span>
                <a href={`mailto:${personalInfo.email}`} className="email-address">
                  {personalInfo.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="copy-btn"
                title="Copy email address"
                aria-label={copyStatus === 'copied' ? 'Copied email address' : 'Copy email address'}
              >
                {copyStatus === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span className="copy-label" aria-live="polite">
                  {copyStatus === 'copied' ? 'Copied' : 'Copy'}
                </span>
              </button>
              {copyStatus === 'error' && <p className="copy-error-note" role="status">Copy failed. Select the address to copy it manually.</p>}
            </div>

            <div className="social-links-card">
              <h3 className="social-card-title">Verified Profiles</h3>
              <div className="social-pill-grid">
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <LinkedinIcon size={16} />
                  <span>LinkedIn</span>
                  <ExternalLink size={12} className="social-external" aria-hidden="true" />
                </a>

                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                  <ExternalLink size={12} className="social-external" aria-hidden="true" />
                </a>

                <a
                  href={personalInfo.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <span className="pill-dot" style={{ background: '#F59E0B' }} aria-hidden="true"></span>
                  <span>LeetCode</span>
                  <ExternalLink size={12} className="social-external" aria-hidden="true" />
                </a>

                <a
                  href={personalInfo.socials.codeforces}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <span className="pill-dot" style={{ background: '#10B981' }} aria-hidden="true"></span>
                  <span>Codeforces</span>
                  <ExternalLink size={12} className="social-external" aria-hidden="true" />
                </a>

                <a
                  href={personalInfo.socials.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <span className="pill-dot" style={{ background: '#A855F7' }} aria-hidden="true"></span>
                  <span>CodeChef</span>
                  <ExternalLink size={12} className="social-external" aria-hidden="true" />
                </a>

                <a
                  href={personalInfo.socials.codolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <span className="pill-dot" style={{ background: '#38BDF8' }} aria-hidden="true"></span>
                  <span>Codolio</span>
                  <ExternalLink size={12} className="social-external" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="status-note">
              <span className="status-dot" aria-hidden="true"></span>
              <span>Typically replies within 24 hours.</span>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-col">
            <form onSubmit={handleSubmit} className="contact-form">
              <h3 className="form-title">Write a message</h3>

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">Your Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="e.g. Ananya Sharma…"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">Your Email</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    required
                    autoComplete="email"
                    spellCheck={false}
                    placeholder="you@company.com…"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">Subject</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  required
                  autoComplete="off"
                  placeholder="Internship / Backend Role / Collaboration…"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="What would you like to discuss?"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary submit-btn">
                <span>Open email draft</span>
                <Send size={15} aria-hidden="true" />
              </button>

              {submitted && (
                <div className="form-success-note" role="status" aria-live="polite">
                  <Check size={16} aria-hidden="true" />
                  <span>Check your email app for the draft.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
