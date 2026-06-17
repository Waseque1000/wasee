"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer id="contact" className="section" style={{ paddingBottom: '2rem' }}>
      <div className="stacked-header-container">
        <h2 className="stacked-header-white" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>BOOK A</h2>
        <h2 className="stacked-header-dark" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>MEETING</h2>
      </div>
      
      <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', lineHeight: 1.6 }}>
        Need help with a project, collaboration, consultation, startup idea, or freelance opportunity? Choose a convenient date and time, and I'll get back to you as soon as possible.
      </p>

      <motion.form 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: '4rem' }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label className="form-label">Full Name</label>
            <input type="text" className="form-input" placeholder="Your Name" />
          </div>
          <div>
            <label className="form-label">Email Address</label>
            <input type="email" className="form-input" placeholder="Your@email.com" />
          </div>
        </div>

        <div>
          <label className="form-label">Message</label>
          <textarea className="form-textarea" placeholder="Message" rows="5" style={{ resize: 'vertical' }}></textarea>
        </div>

        <button type="submit" className="btn-primary" style={{ padding: '1rem' }}>
          Submit Request
        </button>
      </motion.form>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
        <p>Waseque Arafat © 2026</p>
        <p style={{ textAlign: 'center', fontSize: '0.75rem' }}>Built with React, Tailwind CSS, GSAP, Framer Motion, and a passion for creating meaningful digital experiences.</p>
        <p style={{ fontStyle: 'italic', marginTop: '1rem', color: '#888' }}>"Transforming ideas into scalable digital solutions."</p>
      </div>
    </footer>
  );
}
