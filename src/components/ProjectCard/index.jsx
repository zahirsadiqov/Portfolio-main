import React from 'react';

export default function ProjectCard({ project }) {
  return <article className="project-card">
    <div className="project-card-inner">
      <div className="project-card-top"><span className="project-category">{project.category}</span><span className="project-label">PROJECT</span></div>
      <h3>{project.title}</h3><p className="project-description">{project.description}</p>
      <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      <div className="project-card-footer"><a href="#contact">View Details ↗</a><span>GitHub&nbsp;&nbsp; Live Demo</span></div>
    </div>
  </article>;
}
