import { useState } from 'react';
import { personalInfo } from '../../data/portfolio';
import { submitContactForm } from '../../utils/supabase';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import MagneticButton from '../../components/MagneticButton/MagneticButton';
import GlassCard from '../../components/GlassCard/GlassCard';
import styles from './Contact.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ text: '', type: '' }); // type: 'success' | 'error'
  const [showForm, setShowForm] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatusMessage({ text: 'All fields are required.', type: 'error' });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage({ text: '', type: '' });

    try {
      const response = await submitContactForm(formData);
      if (response.success) {
        setStatusMessage({ text: response.message, type: 'success' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatusMessage({ text: 'Failed to send message.', type: 'error' });
      }
    } catch (err) {
      console.error(err);
      setStatusMessage({ text: err.message || 'An error occurred. Please try again.', type: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Section Heading */}
        <SectionHeading
          title="Let's Orbit Together"
          subtitle="Connect & Collaborate"
          align="center"
        />

        <div className={styles.wrapper}>
          {/* Direct Contact Links */}
          <div className={styles.directContact}>
            <p className={styles.introText}>
              Always open to connecting with fellow innovators, security enthusiasts, and creative minds. Let's build something weightless.
            </p>

            {/* Huge Underline animated Email link */}
            <div className={styles.emailContainer}>
              <a href={`mailto:${personalInfo.email}`} className={styles.emailLink}>
                {personalInfo.email}
              </a>
            </div>

            {/* Social Links Row */}
            <div className={styles.socialsRow}>
              {Object.entries(personalInfo.socials).map(([platform, url]) => (
                <MagneticButton
                  key={platform}
                  href={url}
                  variant="ghost"
                  size="sm"
                  className={styles.socialBtn}
                  strength={0.3}
                >
                  {platform}
                </MagneticButton>
              ))}
            </div>

            {/* Form Toggle Button */}
            <div className={styles.toggleContainer}>
              <button
                className={styles.toggleBtn}
                onClick={() => setShowForm(!showForm)}
              >
                {showForm ? 'Hide message terminal' : 'Or send a direct transmission'}
              </button>
            </div>
          </div>

          {/* Collapsible Contact Form */}
          {showForm && (
            <div className={`${styles.formContainer} ${showForm ? styles.visible : ''}`}>
              <GlassCard noFloat={true} className={styles.card}>
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="name">Identification / Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Neo"
                      required
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="email">Comms Link / Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. neo@matrix.io"
                      required
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="message">Transmission Payload</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Your message encrypted in transit..."
                      rows="5"
                      required
                    />
                  </div>

                  {statusMessage.text && (
                    <div className={`${styles.status} ${styles[statusMessage.type]}`}>
                      {statusMessage.text}
                    </div>
                  )}

                  <MagneticButton
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={isSubmitting}
                    className={styles.submitBtn}
                  >
                    {isSubmitting ? 'Transmitting...' : 'Send Payload'}
                  </MagneticButton>
                </form>
              </GlassCard>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
