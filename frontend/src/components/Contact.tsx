import { portfolio } from '../content';

function selectIconClass(href: string) {
  if (href.startsWith('mailto:')) return 'fas fa-envelope';
  if (href.includes('linkedin.com')) return 'fab fa-linkedin';
  return 'fab fa-github';
}

export default function Contact() {
  return (
    <footer className="border-t border-border">
      <section className="section-wrap py-16 text-center">
        <p className="eyebrow">Let’s connect</p>
        <h2 className="section-title">Let’s build something useful.</h2>
        <p className="section-copy mx-auto mt-2">
          Open to software engineering, machine learning engineering, and
          forward deployment opportunities.
        </p>
        <div className="mt-8 flex flex-col md:flex-row justify-center gap-5 md:gap-12">
          {portfolio.profile.links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
            >
              <i className={`${selectIconClass(href)} text-primary mr-2`} />
              {label}
            </a>
          ))}
        </div>
      </section>
      <div className="border-t border-border py-5 px-6 text-center text-[12px] text-text-subtle">
        © 2026 {portfolio.profile.name}. Built with care and clean interfaces.
      </div>
    </footer>
  );
}
