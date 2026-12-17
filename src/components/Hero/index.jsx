import React from 'react';
import profileImage from '../../assets/images/zahir-sadiqov.jpeg';

export default function Hero() {
  return <section className="hero wrap" id="home">
    <div className="hero-copy">
      <p className="eyebrow"><span className="status-dot" /> WCU · MECHATRONICS &amp; ROBOTICS</p>
      <h1>Making ideas <span>move.</span></h1>
      <p className="hero-text">I’m Zahir Sadiqov, a second-year Mechatronics and Robotics Engineering student at Western Caspian University. I’m interested in the point where machines, code, and thoughtful design come together.</p>
      <div className="hero-actions"><a className="button button-dark" href="#projects">Explore my work <span>↘</span></a><a className="text-link" href="#about">A little about me <span>↓</span></a></div>
      <div className="hero-meta"><span>MECHATRONICS ENGINEERING</span><span>YEAR 02 · BAKU</span></div>
    </div>
    <div className="hero-art hero-profile"><img className="profile-photo" src={profileImage} alt="Zahir Sadiqov" /><div className="photo-wash" /><span className="art-caption">FIG. 01 <b>IDEA → MOTION</b></span><span className="art-coordinate">40° 23′ N<br />49° 52′ E</span><span className="art-stamp">M&amp;R<br />STUDENT</span></div>
  </section>;
}
