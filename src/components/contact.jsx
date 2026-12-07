
import { motion } from 'framer-motion';
import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setSubmitted(false);
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailAddress = 'aminabeevi561@gmail.com';

    const emailBody = `
Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}
    `;

    const mailtoLink = `mailto:${emailAddress}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">GET IN TOUCH</span>
          <h2>
            Let's <span>Connect</span>
          </h2>
          <p>
            Have a project idea, collaboration opportunity or
            just want to connect? Feel free to reach out.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Let's build something meaningful.</h3>

            <p className="contact-info-description">
              I'm interested in AI development, software projects,
              collaborations and innovative technology.
            </p>

            <a
              href="mailto:aminabeevi561@gmail.com"
              className="contact-info-item"
            >
              <div className="contact-info-icon">@</div>
              <div>
                <span>Email</span>
                <h4>aminabeevi561@gmail.com</h4>
              </div>
              <span className="contact-arrow">↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/amina-beevi-s-69b6ba33a/"
              target="_blank"
              rel="noreferrer"
              className="contact-info-item"
            >
              <div className="contact-info-icon">in</div>
              <div>
                <span>LinkedIn</span>
                <h4>Connect with me</h4>
              </div>
              <span className="contact-arrow">↗</span>
            </a>

            <a
              href="https://github.com/Amina-12-collab"
              target="_blank"
              rel="noreferrer"
              className="contact-info-item"
            >
              <div className="contact-info-icon">&lt;/&gt;</div>
              <div>
                <span>GitHub</span>
                <h4>Explore my projects</h4>
              </div>
              <span className="contact-arrow">↗</span>
            </a>
          </motion.div>

          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Your Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                Send Message <span>↗</span>
              </button>

              <p className="contact-form-note" role="status">
                {submitted ? 'Your email app should open with the message ready to send.' : 'Your email app will open with your message ready to send.'}
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
