import { portfolio } from '../content';

export default function Experience() {
  return (
    <section className="section-wrap experience-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Background</p>
          <h2 className="section-title">Built through ownership.</h2>
        </div>
        <p className="section-copy">
          I value clear communication, reliable execution, and learning fast in
          complex environments.
        </p>
      </div>
      <div className="timeline">
        {portfolio.experience.map((item) => (
          <div className="timeline-row" key={item.period}>
            <time>{item.period}</time>
            <div>
              <h3>{`${item.org} · ${item.role}`}</h3>
              <p>{item.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
