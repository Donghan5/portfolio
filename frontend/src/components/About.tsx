import { capabilities } from '../content';

const listFormat = new Intl.ListFormat('en', {
  style: 'long',
  type: 'conjunction',
});

export default function About() {
  return (
    <section className="section-wrap about-section">
      <div className="about-intro">
        <p className="eyebrow">How I work</p>
        <h2 className="section-title">
          Strong foundations make ambitious products practical.
        </h2>
      </div>
      <div className="capability-list">
        {capabilities.map((capability, index) => (
          <article key={capability.group} className="capability">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{capability.group}</h3>
            <p>{`${listFormat.format(capability.items)}.`}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
