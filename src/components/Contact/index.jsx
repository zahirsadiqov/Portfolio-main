import React from 'react';
import { profile } from '../../mock/profile';

export default function Contact() {
  const canSend = Boolean(profile.email);

  function handleSubmit(event) {
    event.preventDefault();
    if (!profile.email) return;
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(form.get('subject'));
    const body = encodeURIComponent(`From: ${form.get('name')} (${form.get('senderEmail')})\n\n${form.get('message')}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  const links = [
    { label: 'Email', value: profile.email, href: profile.email ? `mailto:${profile.email}` : '' },
    { label: 'GitHub', value: profile.github, href: profile.github },
    { label: 'LinkedIn', value: profile.linkedin, href: profile.linkedin },
    { label: 'Phone', value: profile.phone, href: profile.phone ? `tel:${profile.phone}` : '' },
  ].filter((link) => link.value);

  return <section className="contact section wrap" id="contact">
    <div className="section-heading"><p className="eyebrow">GET IN TOUCH</p><h2>Let’s Work <span>Together</span></h2><p className="section-description">Have a project in mind or an opportunity to discuss? I’d love to hear from you.</p></div>
    <div className="contact-layout">
      <div className="contact-copy"><h3>Let’s connect</h3><p>I’m always open to discussing new projects, creative ideas, and opportunities to grow.</p>
        <div className="contact-links">{links.length ? links.map((link) => <a className="contact-link" href={link.href} key={link.label} target={['GitHub', 'LinkedIn'].includes(link.label) ? '_blank' : undefined} rel={['GitHub', 'LinkedIn'].includes(link.label) ? 'noreferrer' : undefined}><span className="contact-icon">{link.label === 'Email' ? '✉' : link.label === 'GitHub' ? '⌘' : link.label === 'LinkedIn' ? 'in' : '☎'}</span><span><small>{link.label}</small><b>{link.value}</b></span></a>) : <p className="contact-pending">Email and profile links will appear here.</p>}</div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Your Name<input name="name" type="text" placeholder="Enter your name" required /></label>
        <label>Your Email<input name="senderEmail" type="email" placeholder="Enter your email" required /></label>
        <label>Subject<input name="subject" type="text" placeholder="What is this about?" required /></label>
        <label>Message<textarea name="message" placeholder="Write your message..." rows="4" required /></label>
        <button className="button button-dark" type="submit" disabled={!canSend}>Send Message <span>↗</span></button>
        {!canSend && <small className="form-note">Share your email address to enable message sending.</small>}
      </form>
    </div>
  </section>;
}
