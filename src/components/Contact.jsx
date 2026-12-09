import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { contactInfo } from '../data/portfolioData';

const REQUEST_TIMEOUT_MS = 8000;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    _honey: '',
  });
  const [status, setStatus] = useState({
    state: 'idle', // 'idle' | 'submitting' | 'success' | 'activation' | 'error'
    text: '',
    draft: null,
  });

  const usesWeb3Forms = Boolean(contactInfo.web3formsAccessKey?.trim());

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        state: 'error',
        text: 'Please fill in your name, email address, and message.',
        draft: null,
      });
      return;
    }

    const draft = {
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    };

    setStatus({ state: 'submitting', text: '', draft });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      let response;

      if (usesWeb3Forms) {
        const body = new FormData();
        body.append('access_key', contactInfo.web3formsAccessKey.trim());
        body.append('name', trimmedName);
        body.append('email', trimmedEmail);
        body.append('message', trimmedMessage);
        body.append('subject', `Portfolio inquiry from ${trimmedName}`);
        body.append('from_name', 'Manjunath Portfolio');
        body.append('replyto', trimmedEmail);
        if (formData._honey) {
          body.append('botcheck', 'true');
        }

        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body,
          signal: controller.signal,
        });
      } else {
        response = await fetch(`https://formsubmit.co/ajax/${contactInfo.email}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            _subject: `Portfolio inquiry from ${trimmedName}`,
            _honey: formData._honey,
          }),
          signal: controller.signal,
        });
      }

      const result = await response.json().catch(() => ({}));
      const isSuccess =
        response.ok && (result.success === true || result.success === 'true');

      if (isSuccess) {
        setStatus({
          state: 'success',
          text: 'Thank you! Your message has been sent successfully.',
          draft: null,
        });
        setFormData({ name: '', email: '', message: '', _honey: '' });
        return;
      }

      const messageText = String(result.message || '');
      if (!usesWeb3Forms && messageText.toLowerCase().includes('activation')) {
        setStatus({
          state: 'activation',
          text: `One-time form activation required: FormSubmit sent an "Activate Form" email to ${contactInfo.email}. Click that link once to enable inbox delivery.`,
          draft,
        });
        return;
      }

      setStatus({
        state: 'error',
        text:
          messageText ||
          'Unable to send right now. Please try again or use your email app below.',
        draft,
      });
    } catch (error) {
      const isTimeout = error?.name === 'AbortError';
      setStatus({
        state: 'error',
        text: isTimeout
          ? 'The mail relay took too long to respond. You can send instantly via your email app below, or add a free Web3Forms key in portfolioData.js for ~300ms delivery.'
          : 'Network error while sending your message. You can send it directly using your email app below.',
        draft,
      });
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const buildMailtoHref = () => {
    const draft = status.draft;
    if (!draft) return `mailto:${contactInfo.email}`;
    const subject = encodeURIComponent(`Portfolio inquiry from ${draft.name}`);
    const body = encodeURIComponent(
      `Name: ${draft.name}\nEmail: ${draft.email}\n\n${draft.message}`
    );
    return `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Connect</span>
          <h2 className="section-title">{contactInfo.heading}</h2>
          <p className="section-subtitle">{contactInfo.description}</p>
        </div>

        <div className="contact-grid">
          <div>
            <div className="contact-links">
              <a href={`mailto:${contactInfo.email}`} className="contact-link-card">
                <div className="highlight-icon" aria-hidden="true">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="contact-link-label">Email</div>
                  <div className="contact-link-value">{contactInfo.email}</div>
                </div>
              </a>

              <a
                href={contactInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-card"
              >
                <div className="highlight-icon" aria-hidden="true">
                  <Github size={20} />
                </div>
                <div>
                  <div className="contact-link-label">GitHub</div>
                  <div className="contact-link-value">{contactInfo.githubLabel}</div>
                </div>
              </a>

              <a
                href={contactInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-card"
              >
                <div className="highlight-icon" aria-hidden="true">
                  <Linkedin size={20} />
                </div>
                <div>
                  <div className="contact-link-label">LinkedIn</div>
                  <div className="contact-link-value">{contactInfo.linkedinLabel}</div>
                </div>
              </a>
            </div>
          </div>

          <div className="card">
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="_honey"
                value={formData._honey}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                style={{ display: 'none' }}
                aria-hidden="true"
              />

              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className="form-input"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={status.state === 'submitting'}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={status.state === 'submitting'}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-textarea"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  disabled={status.state === 'submitting'}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={status.state === 'submitting'}
              >
                <Send size={17} />
                {status.state === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>

              {status.state === 'success' && (
                <div className="form-feedback form-feedback-success" role="status">
                  <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={18} style={{ flexShrink: 0, color: '#4ade80' }} />
                    <span>{status.text}</span>
                  </p>
                </div>
              )}

              {(status.state === 'activation' || status.state === 'error') && (
                <div
                  className={`form-feedback${status.state === 'error' ? ' form-feedback-error' : ''}`}
                  role="status"
                >
                  <p style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <AlertCircle
                      size={18}
                      style={{
                        flexShrink: 0,
                        marginTop: '2px',
                        color: status.state === 'error' ? '#f87171' : '#60a5fa',
                      }}
                    />
                    <span>{status.text}</span>
                  </p>
                  {status.draft && (
                    <div className="form-feedback-actions">
                      <a href={buildMailtoHref()} className="btn btn-secondary">
                        <Mail size={16} />
                        Open in Email App
                      </a>
                    </div>
                  )}
                </div>
              )}

              <div className="form-note">
                <AlertCircle size={18} style={{ flexShrink: 0, color: '#a78bfa', marginTop: '2px' }} />
                <span>
                  Please check your <strong>Spam</strong>, <strong>Promotions</strong>, and{' '}
                  <strong>Updates</strong> folders in your mail if you don&apos;t see a response in
                  your primary inbox.
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
