interface SectionHeadingProps {
  id: string; // heading id, referenced by the section's aria-labelledby
  index: number;
  title: string; // e.g. '~/PROJECTS'
  path: string; // decorative path label on the right
  label?: string; // readable name for screen readers when the title is a path
}

export default function SectionHeading({
  id,
  index,
  title,
  path,
  label,
}: SectionHeadingProps) {
  return (
    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 font-mono">
      <h2
        id={id}
        className="m-0 flex items-baseline gap-3 text-[15px] font-semibold tracking-[0.02em]"
      >
        <span aria-hidden="true" className="text-accent">
          &gt;&gt;
        </span>
        <span aria-hidden="true" className="text-xs font-normal text-muted">
          [{String(index).padStart(2, '0')}]
        </span>
        <span>
          {title}
          {label && <span className="sr-only"> — {label}</span>}
        </span>
      </h2>
      <span aria-hidden="true" className="text-xs text-muted">
        {path}
      </span>
    </div>
  );
}
