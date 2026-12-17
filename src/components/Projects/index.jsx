import React from 'react';
import ProjectCard from '../ProjectCard';
import { projects } from '../../mock/projects';
export default function Projects() {
  return <section className="projects section wrap" id="projects"><div className="section-heading"><p className="eyebrow">WHAT I’VE BUILT</p><h2>Featured <span>Project</span></h2><p className="section-description">A look at one of my projects.</p></div><div className="project-grid">{projects.map((project) => <ProjectCard project={project} key={project.title} />)}</div></section>;
}
