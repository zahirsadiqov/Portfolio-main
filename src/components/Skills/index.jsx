import React from 'react';
import { skills } from '../../mock/skills';
export default function Skills() {
  return <section className="skills-section section wrap" id="skills" aria-labelledby="skills-title"><div className="section-heading"><p className="eyebrow">MY EXPERTISE</p><h2 id="skills-title">Technical <span>Skills</span></h2><p className="section-description">Technologies and tools I use to build modern web applications.</p></div><div className="skill-grid">{skills.map((group) => <article className="skill-card" key={group.title}><h3>{group.title}</h3><div className="skill-list">{group.items.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div></article>)}</div></section>;
}
