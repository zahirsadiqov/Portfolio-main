import React from 'react';
import { profile } from '../../mock/profile';

export default function About() {
  return <section className="about section wrap" id="about">
    <div className="section-heading"><p className="eyebrow">GET TO KNOW ME</p><h2>About <span>Me</span></h2></div>
    <div className="about-layout">
      <div className="about-content"><h3>Curious about how things work.</h3><p>I’m Zahir Sadiqov, a second-year Mechatronics and Robotics Engineering student at Western Caspian University.</p><p>I’m interested in robotics, engineering, and building useful digital projects. I’m currently growing my frontend skills while learning how software and hardware can work together.</p><div className="about-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={`mailto:${profile.email}`}>Email ↗</a></div></div>
      <div className="about-highlights">{[['01', 'Engineering Mindset', 'Breaking complex ideas into practical steps.'], ['02', 'Curiosity', 'Exploring robotics, code, and new technology.'], ['03', 'Continuous Growth', 'Learning, experimenting, and improving every day.']].map(([number, title, text]) => <article className="highlight-card" key={number}><span>{number}</span><h4>{title}</h4><p>{text}</p></article>)}</div>
    </div>
  </section>;
}
