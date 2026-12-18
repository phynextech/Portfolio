// src/components/shared/ContactSection.jsx
import { useState } from 'react';
import { Mail, MapPin, Copy, Check, Send, ExternalLink, AlertCircle } from 'lucide-react';
import { profile, contactConfig } from '../../data/profile';
import { brandInfo } from '../../data/projects';
import { LinkedInIcon } from '../icons/TechIcons';
import SectionHeader from './SectionHeader';
import styles from './ContactSection.module.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TOPIC_OPTIONS = [
  'Product / Project Inquiry',
  'Full-Stack / Android Role',
  'AI / Research Collaboration',
  'General Message',
  'Custom',
];

function isConfiguredUrl(val) {
  return Boolean(val && !val.startsWith('[') && (val.startsWith('http') || val.startsWith('/')));
}

export default function ContactSection({ variant = 'brand' }) {
  const isBrand = variant === 'brand';
  const activeEmail = isBrand ? brandInfo.links.email : profile.links.email;

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: isBrand ? 'Product / Project Inquiry' : 'Full-Stack / Android Role',
    customTopic: '',
    message: '',
    website: '', // Honeypot field
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const formspreeEndpoint = contactConfig.formspreeEndpoint;
  const hasFormspree = Boolean(
    formspreeEndpoint && !formspreeEndpoint.includes('[YOUR_FORMSPREE_ID]')
  );
  const submitEndpoint = hasFormspree
    ? formspreeEndpoint
    : `https://formsubmit.co/ajax/${encodeURIComponent(activeEmail)}`;

  const resolvedTopic =
    form.subject === 'Custom' ? form.customTopic.trim() : form.subject;

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject === 'Custom' && form.customTopic.trim().length < 3) {
      nextErrors.customTopic = 'Please enter your custom topic (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildMailtoHref = () => {
    const prefix = isBrand ? 'PHYNEX' : 'Prem M Portfolio';
    const subj = encodeURIComponent(`[${prefix}] ${resolvedTopic} — ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nTopic: ${resolvedTopic}\n\n${form.message.trim()}`
    );
    return `mailto:${activeEmail}?subject=${subj}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Honeypot check: silently ignore automated bot submissions
    if (form.website.trim() !== '') {
      setStatus({ type: 'success', message: 'Thank you! Your message has been received.' });
      return;
    }

    if (!validate()) return;

    setStatus({ type: 'submitting', message: '' });

    try {
      const payload = hasFormspree
        ? {
            name: form.name.trim(),
            email: form.email.trim(),
            subject: resolvedTopic,
            message: form.message.trim(),
            source: isBrand ? 'phynex.in/' : 'phynex.in/about-me',
          }
        : {
            name: form.name.trim(),
            email: form.email.trim(),
            topic: resolvedTopic,
            message: form.message.trim(),
            _subject: `[${isBrand ? 'PHYNEX' : 'Prem M'}] ${resolvedTopic}`,
            _replyto: form.email.trim(),
            _template: 'table',
          };

      const response = await fetch(submitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && data.success === 'false')) {
        throw new Error(data?.message || 'Submission failed');
      }

      setStatus({
        type: 'success',
        message: `Message sent to ${activeEmail}. I will get back to you soon.`,
      });
      setForm((prev) => ({
        ...prev,
        name: '',
        email: '',
        customTopic: '',
        message: '',
        website: '',
      }));
    } catch {
      setStatus({
        type: 'error',
        message: `Unable to send automatically right now. You can email ${activeEmail} directly below.`,
      });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(activeEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="contact" className="section-pad" aria-labelledby="contact-heading">
      <div className="container">
        <div className="reveal">
          <SectionHeader
            eyebrow={isBrand ? 'Get in Touch' : 'Contact'}
            title={
              isBrand ? (
                <>
                  Work with <span className="gradient-text">PHYNEX</span>
                </>
              ) : (
                <>
                  Connect with <span className="gradient-text">Prem M</span>
                </>
              )
            }
            subtitle={
              isBrand
                ? `Have a mobile app, web platform, or AI product idea? Send a message directly to ${activeEmail} below.`
                : `Open to full-stack, Android, and AI/ML opportunities, internships, and technical collaborations via ${activeEmail}.`
            }
          />
        </div>

        <div className={styles.grid}>
          {/* Direct Channels */}
          <div className={`${styles.infoCol} reveal`}>
            <div className={`surface-card ${styles.channelCard}`}>
              <h3 id="contact-heading" className={styles.cardHeading}>
                Direct Channels
              </h3>

              <div className={styles.channelList}>
                <div className={styles.channelItem}>
                  <div className={styles.channelIcon}>
                    <Mail size={18} aria-hidden="true" />
                  </div>
                  <div className={styles.channelText}>
                    <span className={styles.channelLabel}>
                      {isBrand ? 'PHYNEX Email' : 'Personal Email'}
                    </span>
                    <a href={`mailto:${activeEmail}`} className={styles.channelValue}>
                      {activeEmail}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className={styles.copyBtn}
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.channelItemLink}
                >
                  <div className={styles.channelIcon}>
                    <LinkedInIcon size={18} />
                  </div>
                  <div className={styles.channelText}>
                    <span className={styles.channelLabel}>LinkedIn</span>
                    <span className={styles.channelValue}>{profile.links.linkedinHandle}</span>
                  </div>
                  <ExternalLink size={15} className={styles.extIcon} aria-hidden="true" />
                </a>

                <div className={styles.channelItem}>
                  <div className={styles.channelIcon}>
                    <MapPin size={18} aria-hidden="true" />
                  </div>
                  <div className={styles.channelText}>
                    <span className={styles.channelLabel}>Location</span>
                    <span className={styles.channelValue}>{profile.location}</span>
                  </div>
                </div>
              </div>

              <div className={styles.placeholderLinks}>
                <p className={styles.placeholderTitle}>Developer Profiles</p>
                <div className={styles.profileChips}>
                  {isConfiguredUrl(brandInfo.links.github) ? (
                    <a
                      href={brandInfo.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      GitHub <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="chip" title="Update in src/data/projects.js">
                      GitHub: {brandInfo.links.github}
                    </span>
                  )}

                  {isConfiguredUrl(brandInfo.links.playStoreDeveloper) ? (
                    <a
                      href={brandInfo.links.playStoreDeveloper}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      Google Play <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="chip" title="Update in src/data/projects.js">
                      Play Store: {brandInfo.links.playStoreDeveloper}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`${styles.formCol} reveal`}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className={`surface-card ${styles.formCard}`}
              aria-label="Contact form"
            >
              {/* Honeypot spam trap */}
              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor={`website-${variant}`}>Leave this field empty</label>
                <input
                  id={`website-${variant}`}
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className={styles.rowTwo}>
                <div className={styles.field}>
                  <label htmlFor={`name-${variant}`} className={styles.label}>
                    Name
                  </label>
                  <input
                    id={`name-${variant}`}
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `name-err-${variant}` : undefined}
                  />
                  {errors.name && (
                    <p id={`name-err-${variant}`} className={styles.errorMsg} role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor={`email-${variant}`} className={styles.label}>
                    Email
                  </label>
                  <input
                    id={`email-${variant}`}
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `email-err-${variant}` : undefined}
                  />
                  {errors.email && (
                    <p id={`email-err-${variant}`} className={styles.errorMsg} role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor={`subject-${variant}`} className={styles.label}>
                  Topic
                </label>
                <select
                  id={`subject-${variant}`}
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className={styles.input}
                >
                  {TOPIC_OPTIONS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              {form.subject === 'Custom' && (
                <div className={styles.field}>
                  <label htmlFor={`custom-topic-${variant}`} className={styles.label}>
                    Custom Topic
                  </label>
                  <input
                    id={`custom-topic-${variant}`}
                    name="customTopic"
                    type="text"
                    required
                    value={form.customTopic}
                    onChange={handleChange}
                    placeholder="Enter your custom topic..."
                    className={`${styles.input} ${errors.customTopic ? styles.inputError : ''}`}
                    aria-invalid={Boolean(errors.customTopic)}
                    aria-describedby={errors.customTopic ? `custom-topic-err-${variant}` : undefined}
                  />
                  {errors.customTopic && (
                    <p id={`custom-topic-err-${variant}`} className={styles.errorMsg} role="alert">
                      {errors.customTopic}
                    </p>
                  )}
                </div>
              )}

              <div className={styles.field}>
                <label htmlFor={`message-${variant}`} className={styles.label}>
                  Message
                </label>
                <textarea
                  id={`message-${variant}`}
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me briefly about your project, role, or question..."
                  className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? `message-err-${variant}` : undefined}
                />
                {errors.message && (
                  <p id={`message-err-${variant}`} className={styles.errorMsg} role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className={styles.submitRow}>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={status.type === 'submitting'}
                >
                  <Send size={16} aria-hidden="true" />
                  {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
                <span className={styles.recipientNote}>
                  Delivers to <code>{activeEmail}</code>
                </span>
              </div>

              <div aria-live="polite" className={styles.statusRegion}>
                {status.type === 'success' && (
                  <p className={styles.statusSuccess}>{status.message}</p>
                )}
                {status.type === 'error' && (
                  <div className={styles.statusErrorBox}>
                    <p className={styles.statusError}>
                      <AlertCircle size={16} aria-hidden="true" />
                      <span>{status.message}</span>
                    </p>
                    <a href={buildMailtoHref()} className="btn btn-secondary btn-sm">
                      <Mail size={15} aria-hidden="true" />
                      Send via Email App
                    </a>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
