import { useState } from 'react';
import { portfolio, type Track } from '../content';

type TrackFilter = 'All' | Track;
const projects = portfolio.projects.filter((project) => project.featured);
const trackFilters: TrackFilter[] = [
  'All',
  'Software Engineering',
  'Machine Learning',
  'Forward Deployment',
];

export default function Projects() {
  const [activeTrack, setActiveTrack] = useState<TrackFilter>('All');
  const visibleProjects =
    activeTrack === 'All'
      ? projects
      : projects.filter((project) => project.tracks.includes(activeTrack));
  return (
    <section className="section-wrap projects-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">Proof across the stack.</h2>
        </div>
        <p className="section-copy">
          Projects chosen for engineering depth, validation, and the ability to
          deliver working systems.
        </p>
      </div>
      <div
        className="role-tabs"
        role="tablist"
        aria-label="Filter projects by role"
      >
        {trackFilters.map((track) => (
          <button
            key={track}
            role="tab"
            aria-selected={activeTrack === track}
            onClick={() => setActiveTrack(track)}
            className={activeTrack === track ? 'active' : ''}
          >
            {track}
          </button>
        ))}
      </div>
      <div className="project-list">
        {visibleProjects.map((project, index) => (
          <article className="project-row" key={project.title}>
            <span className="project-number">0{index + 1}</span>
            <div className="project-main">
              <p className="project-label">{project.label}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
            <div className="project-proof">
              <p>{project.evidence}</p>
              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            {project.repoUrl && (
              <a
                className="project-link"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} on GitHub`}
              >
                <i className="fab fa-github" aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
